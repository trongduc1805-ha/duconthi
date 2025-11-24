import { Quiz, Question } from '../types';

export const parseQuizData = (jsonContent: string | any, fileName: string): Quiz => {
  try {
    const parsedData = typeof jsonContent === 'string' ? JSON.parse(jsonContent) : jsonContent;
    
    let extractedQuestions: Question[] = [];
    let title = fileName.replace('.json', '').replace('.txt', '');

    // Case 1: Complex Structure (testVariant -> sections -> qaList)
    const sections = parsedData?.data?.testVariant?.sections;
    if (parsedData?.data?.testVariant?.name) {
      title = parsedData.data.testVariant.name;
    }

    if (sections && Array.isArray(sections)) {
      sections.forEach((section: any) => {
        if (section.qaList && Array.isArray(section.qaList)) {
          section.qaList.forEach((item: any) => {
            try {
              const qaContent = item.qa;
              const questionText = qaContent.question.content;
              const optionsRaw = qaContent.question.options;
              const correctIndicesRaw = qaContent.answer.correctAnswers;
              const explanation = qaContent.answer.explain;

              if (questionText && optionsRaw) {
                const options = optionsRaw.map((opt: any) => opt.content);
                const correctIndices = correctIndicesRaw.map((idx: string | number) => 
                  typeof idx === 'string' ? parseInt(idx, 10) : idx
                );

                extractedQuestions.push({
                  id: item.id?.qaId || Math.random().toString(36).substr(2, 9),
                  question: questionText,
                  options: options,
                  correctIndexes: correctIndices,
                  explanation: explanation || "No detailed explanation available."
                });
              }
            } catch (e) {
              console.warn("Skipped malformed question", e);
            }
          });
        }
      });
    } 
    // Case 2: Simple/Clean Structure
    else if (parsedData.questions && Array.isArray(parsedData.questions)) {
        if (parsedData.title) title = parsedData.title;
        extractedQuestions = parsedData.questions;
    }

    if (extractedQuestions.length === 0) {
      throw new Error('No valid questions found in the file.');
    }

    return {
      id: fileName + '-' + Date.now(),
      title: title,
      questions: extractedQuestions,
      createdAt: new Date().toLocaleDateString('en-US'),
      source: 'uploaded' // default, overridden by caller if needed
    };

  } catch (err: any) {
    throw new Error(err.message || "Failed to parse data");
  }
};