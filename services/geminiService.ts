import type { Answers, Score } from '../types';
import { SURVEY_DATA } from '../constants';

/**
 * Note: The API-dependent function `generateAnalysis` has been removed for the demo.
 * The `calculateScores` utility function is kept for potential future use,
 * but is not used in the current demo flow.
 */

export function calculateScores(answers: Answers): { categoryScores: Score[], subCategoryScores: Score[], overallScore: number } {
  const subCategoryScores: Score[] = [];
  const categoryScores: Score[] = [];
  let totalScore = 0;
  let questionCount = 0;

  SURVEY_DATA.forEach(category => {
    let categoryTotal = 0;
    let categoryQuestionCount = 0;
    
    category.subCategories.forEach(subCategory => {
      let subCategoryTotal = 0;
      subCategory.questions.forEach(question => {
        const answer = answers[question.id];
        if (answer !== undefined) {
          subCategoryTotal += answer;
          categoryTotal += answer;
          totalScore += answer;
          questionCount++;
          categoryQuestionCount++;
        }
      });
      const subCategoryScore = subCategory.questions.length > 0 ? subCategoryTotal / subCategory.questions.length : 0;
      subCategoryScores.push({ name: subCategory.title, score: parseFloat(subCategoryScore.toFixed(2)) });
    });

    const categoryScore = categoryQuestionCount > 0 ? categoryTotal / categoryQuestionCount : 0;
    categoryScores.push({ name: category.title, score: parseFloat(categoryScore.toFixed(2)) });
  });

  const overallScore = questionCount > 0 ? totalScore / questionCount : 0;

  return { 
    categoryScores, 
    subCategoryScores, 
    overallScore: parseFloat(overallScore.toFixed(2)) 
  };
}
