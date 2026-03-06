
import fs from 'fs';
import path from 'path';

const curriculumPath = path.join(process.cwd(), 'src/data/curriculum.json');
const rawData = fs.readFileSync(curriculumPath, 'utf-8');
const curriculum = JSON.parse(rawData);

const newSubjects = curriculum.subjects.map((subject: any) => {
  const newTopics = subject.phases.map((oldPhase: any) => {
    // Create Phase 1 (Standard)
    const phase1 = {
      id: `${oldPhase.id}-p1`,
      title: "Fase 1: Conceitos Fundamentais",
      description: "Domine a base antes de avançar.",
      questions: oldPhase.questions,
      type: 'standard'
    };

    // Create Phase 2 (Hard) - using duplicates for now but modifying IDs
    const phase2Questions = oldPhase.questions.map((q: any) => ({
      ...q,
      id: `${q.id}-hard`,
      text: `[DESAFIO] ${q.text}`,
      hint: `DICA AVANÇADA: ${q.hint}`
    }));

    const phase2 = {
      id: `${oldPhase.id}-p2`,
      title: "Fase 2: Aprofundamento Crítico",
      description: "Questões complexas com cronômetro de desbloqueio.",
      questions: phase2Questions,
      type: 'hard',
      unlockDelayHours: 15
    };

    return {
      id: oldPhase.id,
      title: oldPhase.title,
      description: oldPhase.description,
      introMessage: `Você está prestes a iniciar o módulo ${oldPhase.title}. Respire fundo. A Fase 1 foca na construção da base. A Fase 2 exigirá tudo o que você aprendeu.`,
      phases: [phase1, phase2]
    };
  });

  return {
    ...subject,
    topics: newTopics,
    phases: undefined // Remove old key
  };
});

const newCurriculum = {
  ...curriculum,
  subjects: newSubjects
};

fs.writeFileSync(curriculumPath, JSON.stringify(newCurriculum, null, 2));
console.log('Curriculum restructured successfully.');
