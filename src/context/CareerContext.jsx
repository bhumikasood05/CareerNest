import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { careerService } from '../services/careerService';
import { createEmptyWorkspace } from '../data/seedData';
import { computeReadinessScore, makeId } from '../utils/careerUtils';

const CareerContext = createContext(null);

export function CareerProvider({ children }) {
  const [workspace, setWorkspace] = useState(() => careerService.loadWorkspace());

  // Persist every update through the data-access layer
  useEffect(() => {
    careerService.saveWorkspace(workspace);
  }, [workspace]);

  // Apply light/dark theme attribute on <html>
  useEffect(() => {
    const theme = workspace.preferences?.theme || 'light';
    document.documentElement.setAttribute('data-theme', theme);
  }, [workspace.preferences?.theme]);

  const actions = useMemo(
    () => ({
      updateProfile(updates) {
        setWorkspace((prev) => ({
          ...prev,
          profile: { ...prev.profile, ...updates },
        }));
      },
      updatePreferences(updates) {
        setWorkspace((prev) => ({
          ...prev,
          preferences: { ...prev.preferences, ...updates },
        }));
      },
      toggleTheme() {
        setWorkspace((prev) => ({
          ...prev,
          preferences: {
            ...prev.preferences,
            theme: prev.preferences.theme === 'dark' ? 'light' : 'dark',
          },
        }));
      },
      completeOnboarding({ name, college, targetRole, weeklyStudyGoalHours, useDemo }) {
        if (useDemo) {
          const demo = careerService.resetToSeed();
          setWorkspace({
            ...demo,
            onboarded: true,
            profile: {
              ...demo.profile,
              name: name?.trim() || demo.profile.name,
              college: college?.trim() || demo.profile.college,
              targetRole: targetRole?.trim() || demo.profile.targetRole,
            },
            preferences: {
              ...demo.preferences,
              weeklyStudyGoalHours: Number(weeklyStudyGoalHours) || demo.preferences.weeklyStudyGoalHours,
            },
          });
        } else {
          setWorkspace(
            createEmptyWorkspace({ name, college, targetRole }, weeklyStudyGoalHours)
          );
        }
      },

      // Applications CRUD
      addApplication(data) {
        setWorkspace((prev) => ({
          ...prev,
          applications: [{ ...data, id: makeId('app') }, ...prev.applications],
        }));
      },
      updateApplication(id, updates) {
        setWorkspace((prev) => ({
          ...prev,
          applications: prev.applications.map((item) =>
            item.id === id ? { ...item, ...updates } : item
          ),
        }));
      },
      deleteApplication(id) {
        setWorkspace((prev) => ({
          ...prev,
          applications: prev.applications.filter((item) => item.id !== id),
        }));
      },

      // Skills CRUD
      addSkill(data) {
        setWorkspace((prev) => ({
          ...prev,
          skills: [{ ...data, id: makeId('sk'), milestones: data.milestones || [] }, ...prev.skills],
        }));
      },
      updateSkill(id, updates) {
        setWorkspace((prev) => ({
          ...prev,
          skills: prev.skills.map((item) =>
            item.id === id ? { ...item, ...updates } : item
          ),
        }));
      },
      deleteSkill(id) {
        setWorkspace((prev) => ({
          ...prev,
          skills: prev.skills.filter((item) => item.id !== id),
        }));
      },
      toggleSkillMilestone(skillId, milestoneId) {
        setWorkspace((prev) => ({
          ...prev,
          skills: prev.skills.map((skill) => {
            if (skill.id !== skillId) return skill;
            const milestones = skill.milestones.map((m) =>
              m.id === milestoneId ? { ...m, done: !m.done } : m
            );
            return { ...skill, milestones };
          }),
        }));
      },
      addSkillMilestone(skillId, title) {
        setWorkspace((prev) => ({
          ...prev,
          skills: prev.skills.map((skill) =>
            skill.id === skillId
              ? {
                  ...skill,
                  milestones: [
                    ...skill.milestones,
                    { id: makeId('ms'), title: title.trim(), done: false },
                  ],
                }
              : skill
          ),
        }));
      },

      // Learning Planner Tasks CRUD
      addTask(data) {
        setWorkspace((prev) => ({
          ...prev,
          tasks: [{ ...data, id: makeId('task'), completed: Boolean(data.completed) }, ...prev.tasks],
        }));
      },
      updateTask(id, updates) {
        setWorkspace((prev) => ({
          ...prev,
          tasks: prev.tasks.map((item) =>
            item.id === id ? { ...item, ...updates } : item
          ),
        }));
      },
      toggleTask(id) {
        setWorkspace((prev) => ({
          ...prev,
          tasks: prev.tasks.map((item) =>
            item.id === id ? { ...item, completed: !item.completed } : item
          ),
        }));
      },
      deleteTask(id) {
        setWorkspace((prev) => ({
          ...prev,
          tasks: prev.tasks.filter((item) => item.id !== id),
        }));
      },

      // Career Milestones & Readiness Checklist
      addMilestone(data) {
        setWorkspace((prev) => ({
          ...prev,
          milestones: [{ ...data, id: makeId('win') }, ...prev.milestones],
        }));
      },
      deleteMilestone(id) {
        setWorkspace((prev) => ({
          ...prev,
          milestones: prev.milestones.filter((item) => item.id !== id),
        }));
      },
      toggleReadinessItem(id) {
        setWorkspace((prev) => ({
          ...prev,
          readinessChecklist: prev.readinessChecklist.map((item) =>
            item.id === id ? { ...item, done: !item.done } : item
          ),
        }));
      },

      // Data Management
      exportBackup() {
        careerService.exportWorkspaceJSON(workspace);
      },
      importBackup(rawText) {
        const imported = careerService.parseImportedJSON(rawText);
        setWorkspace({ ...imported, onboarded: true });
      },
      resetSampleData() {
        const seed = careerService.resetToSeed();
        setWorkspace(seed);
      },
      clearAllData() {
        setWorkspace(createEmptyWorkspace(workspace.profile, workspace.preferences.weeklyStudyGoalHours));
      },
    }),
    [workspace]
  );

  const metrics = useMemo(() => {
    const apps = workspace.applications || [];
    const skills = workspace.skills || [];
    const tasks = workspace.tasks || [];
    const completedHours = tasks
      .filter((t) => t.completed)
      .reduce((sum, t) => sum + (Number(t.hours) || 0), 0);
    const totalPlannedHours = tasks.reduce((sum, t) => sum + (Number(t.hours) || 0), 0);
    const avgSkillProficiency = skills.length
      ? Math.round(skills.reduce((sum, s) => sum + (Number(s.proficiency) || 0), 0) / skills.length)
      : 0;

    return {
      totalApplications: apps.length,
      activeApplications: apps.filter((a) => !['Rejected', 'Saved'].includes(a.status)).length,
      interviewsCount: apps.filter((a) => a.status === 'Interview').length,
      offersCount: apps.filter((a) => a.status === 'Offer').length,
      avgSkillProficiency,
      completedHours: Math.round(completedHours * 10) / 10,
      totalPlannedHours: Math.round(totalPlannedHours * 10) / 10,
      completedTasks: tasks.filter((t) => t.completed).length,
      totalTasks: tasks.length,
      readinessScore: computeReadinessScore(workspace),
    };
  }, [workspace]);

  return (
    <CareerContext.Provider value={{ workspace, metrics, actions }}>
      {children}
    </CareerContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCareer() {
  const ctx = useContext(CareerContext);
  if (!ctx) throw new Error('useCareer must be used inside CareerProvider');
  return ctx;
}
