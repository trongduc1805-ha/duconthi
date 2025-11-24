import { DataSource } from './types';

// Define the initial data sources located in public/data
export const DATA_SOURCES: DataSource[] = [
  // Chương 1
  { id: 'c1-d1', filename: 'c1-d1.json', name: 'Chương 1 - Đối tượng và nhiệm vụ nghiên cứu của môn học - Đề 1' },
  { id: 'c1-d2', filename: 'c1-d2.json', name: 'Chương 1 - Đối tượng và nhiệm vụ nghiên cứu của môn học - Đề 2' },
  
  // Chương 2
  { id: 'c2-d1', filename: 'c2-d1.json', name: 'Chương 2 - Những vấn đề cơ bản của đầu tư phát triển - Đề 1' },
  { id: 'c2-d2', filename: 'c2-d2.json', name: 'Chương 2 - Những vấn đề cơ bản của đầu tư phát triển - Đề 2' },

  // Chương 3
  { id: 'c3-d1', filename: 'c3-d1.json', name: 'Chương 3 - Nguồn vốn đầu tư - Đề 1' },
  { id: 'c3-d2', filename: 'c3-d2.json', name: 'Chương 3 - Nguồn vốn đầu tư - Đề 2' },

  // Chương 4
  { id: 'c4-d1', filename: 'c4-d1.json', name: 'Chương 4 - Quản lý và kế hoạch hóa đầu tư - Đề 1' },
  { id: 'c4-d2', filename: 'c4-d2.json', name: 'Chương 4 - Quản lý và kế hoạch hóa đầu tư - Đề 2' },

  // Chương 5
  { id: 'c5-d1', filename: 'c5-d1.json', name: 'Chương 5 - Kết quả và hiệu quả của đầu tư phát triển - Đề 1' },
  { id: 'c5-d2', filename: 'c5-d2.json', name: 'Chương 5 - Kết quả và hiệu quả của đầu tư phát triển - Đề 2' },
];

export const DEMO_DATA_STRING = JSON.stringify({
  data: {
    testVariant: {
      name: "General Knowledge Demo",
      sections: [
        {
          qaList: [
            {
              id: { qaId: 1 },
              qa: {
                question: {
                  content: "Which planet is known as the <b>Red Planet</b>?",
                  options: [
                    { content: "Venus" },
                    { content: "Mars" },
                    { content: "Jupiter" },
                    { content: "Saturn" }
                  ]
                },
                answer: {
                  correctAnswers: ["1"],
                  explain: "<b>Mars</b> is often called the Red Planet because the iron oxide prevalent on its surface gives it a reddish appearance."
                }
              }
            },
            {
              id: { qaId: 2 },
              qa: {
                question: {
                  content: "What is the chemical symbol for Gold?",
                  options: [
                    { content: "Au" },
                    { content: "Ag" },
                    { content: "Fe" },
                    { content: "Hg" }
                  ]
                },
                answer: {
                  correctAnswers: ["0"],
                  explain: "The symbol <b>Au</b> comes from the Latin word for gold, <i>aurum</i>."
                }
              }
            },
             {
              id: { qaId: 3 },
              qa: {
                question: {
                  content: "Who wrote 'Romeo and Juliet'?",
                  options: [
                    { content: "Charles Dickens" },
                    { content: "William Shakespeare" },
                    { content: "Jane Austen" },
                    { content: "Mark Twain" }
                  ]
                },
                answer: {
                  correctAnswers: ["1"],
                  explain: "<b>William Shakespeare</b> wrote Romeo and Juliet early in his career."
                }
              }
            }
          ]
        }
      ]
    }
  }
});