const arr0 = [
  { index: 1, isCost: false, time: '2024.09.14', name: '班费自愿缴纳', cost: 4500, purpose: '班级需要' },
  { index: 2, time: '2024.09.18', name: '购买时钟', cost: -9.99, purpose: '班级需要' },
  { index: 3, time: '2024.10.08', name: '购买舞蹈道具', cost: -230, purpose: '运动会表演' },
  { index: 4, time: '2024.10.18', name: '购买运动会横幅', cost: -30, purpose: '运动会表演' },
  { index: 5, time: '2024.11.6', name: '集体打印试卷', cost: -9.5, purpose: '学习用途' },
  { index: 6, time: '2024.11.27', name: '集体购买作业本', cost: -120, purpose: '学习用途' },
  { index: 7, time: '2024.12.1', name: '打印7套语文试卷', cost: -65, purpose: '学习用途' },
  { index: 8, time: '2024.12.9', name: '打印19套数学试卷', cost: -148, purpose: '学习用途' },
  { index: 9, time: '2024.12.24', name: '打印13套语文试卷', cost: -179.4, purpose: '学习用途' },
  { index: 10, time: '2025.02.11', name: '购买黑板报装饰材料', cost: -93, purpose: '班级需要' },
  { index: 11, time: '2025.02.11', name: '购买黑板报装饰材料', cost: -65.96, purpose: '班级需要' },
  { index: 12, time: '2025.02.11', name: '打印班级学号标签', cost: -270, purpose: '学习用途' },
  { index: 13, time: '2025.02.18', name: '数学亮点试卷', cost: -756, purpose: '学习用途' },
  { index: 14, time: '2025.02.24', name: '语文亮点试卷', cost: -810, purpose: '学习用途' },
  { index: 15, time: '2025.03.06', name: '班级垃圾袋', cost: -16.7, purpose: '班级需要' },
  { index: 16, time: '2025.05.20', name: '试卷退费', cost: -90, purpose: '试卷退费' },
  { index: 17, time: '2025.05.20', name: '合唱比赛道具', cost: -160.66, purpose: '班级需要' },
  { index: 18, time: '2025.05.26', name: '语文打印复习资料', cost: -60, purpose: '班级需要' },
  { index: 19, time: '2025.08.29', name: '姓名贴', cost: -221.16, purpose: '班级需要' },
  { index: 20, time: '2025.08.29', name: '开学典礼装饰', cost: -47.7, purpose: '班级需要' },
  { index: 21, time: '2025.08.29', name: '垃圾袋等物品', cost: -26.13, purpose: '班级需要' },
  { index: 22, time: '2025.08.31', name: '退班费', cost: -22, purpose: '班级需要' }
]
const arr1 = [
  { index: 0, isCost: false, time: '2025.09.11', name: '结余', cost: 1068.8, purpose: '结余' },
  { index: 23, time: '2025.09.11', name: '100本语文方格本', cost: -120, purpose: '班级需要' },
  { index: 24, time: '2025.09.18', name: '2个拖把', cost: -32.99, purpose: '班级需要' },
  { index: 25, time: '2025.10.21', name: 'A4纸，表演，黑板贴扇子', cost: -174.64, purpose: '班级需要' },
  { index: 26, time: '2025.11.03', name: '运动会KT板', cost: -72, purpose: '班级需要' },
  { index: 27, time: '2025.11.05', name: '清洁工具', cost: -15.52, purpose: '班级需要' },
  { index: 28, time: '2025.11.10', name: '100本语文方格本', cost: -119.04, purpose: '班级需要' },
  { index: 29, time: '2025.11.20', name: '数学期末试卷打印', cost: -90, purpose: '班级需要' },
  { index: 30, time: '2025.11.29', name: '语文期末试卷打印', cost: -125, purpose: '班级需要' },
  { index: 31, isCost: false,  time: '2025.12.03', name: '班费自愿缴纳', cost: 4500, purpose: '班级需要' },
  { index: 32, time: '2025.12.04', name: '语文作业本100本', cost: -120, purpose: '班级需要' },
  { index: 33, time: '2025.12.29', name: '数学错题打印', cost: -18, purpose: '班级需要' },
  { index: 34, time: '2025.12.28', name: '语文组词单打印', cost: -28, purpose: '班级需要' },
  { index: 35, time: '2026.01.08', name: '语文期末复习试卷3套', cost: -24, purpose: '班级需要' },
  { index: 36, time: '2026.02.27', name: '打印班级学号标签', cost: -225.15, purpose: '班级需要' },
  { index: 37, time: '2026.03.02', name: '开学典礼拉花装饰', cost: -59.6, purpose: '班级需要' },
  { index: 38, time: '2026.03.03', name: '开学板报材料装饰', cost: -228, purpose: '班级需要' },
  { index: 39, time: '2026.03.10', name: '方格本100本', cost: -120, purpose: '班级需要' },
  { index: 40, time: '2026.04.14', name: '方格本100本', cost: -120, purpose: '班级需要' },
  { index: 41, time: '2026.04.26', name: '语文25套试卷打印', cost: -200, purpose: '班级需要' },
  { index: 42, time: '2026.05.31', name: '数学期末复习试卷打印', isNew: true, cost: -147, purpose: '班级需要' },
  { index: 43, time: '2026.05.31', name: '六一义卖物品1', isNew: true, cost: -17.64, purpose: '班级需要' },
  { index: 44, time: '2026.05.31', name: '六一义卖物品2', isNew: true, cost: -81.6, purpose: '班级需要' },
  { index: 45, time: '2026.06.3', name: '六一装饰物品采购', isNew: true, cost: -38.88, purpose: '班级需要' },
  { index: 46, time: '2026.06.4', name: '语文单词单打印8个单元*48份', isNew: true, cost: -57.59, purpose: '班级需要' },
]

const arr = [
  { index: 0, isCost: false, time: '2026.08.31', name: '结余', cost: 3334.15, purpose: '结余' },
  { index: 47, time: '2025.08.31', name: '退班费（潘芊奕）', cost: -74, purpose: '班级需要' },
  { index: 48, time: '2025.08.24', name: '开学大扫除物品', cost: -48.27, purpose: '班级需要' },
  { index: 49, time: '2025.08.26', name: '姓名贴', cost: -179.73, purpose: '班级需要' },
  { index: 50, time: '2025.08.29', name: '入学装饰物品', cost: -12.5, purpose: '班级需要' },
  { index: 51, time: '2025.09.07', name: '讲桌桌垫', isNew: true, cost: -23, purpose: '班级需要' },
  { index: 52, time: '2025.09.07', name: '消防专题安全板报', isNew: true, cost: -129, purpose: '班级需要' },
  { index: 52, time: '2025.09.07', name: '班级文化墙装饰', isNew: true, cost: -23.9, purpose: '班级需要' },
  { index: 52, time: '2025.09.10', name: '亮点语文数学试卷45套(1套给老师)', isNew: true, cost: -1350, purpose: '班级需要' },

]


let newCost100 = 0
let allCost100 = 0
let left100 = 0
let lastLeft100 = 0
for (let i = 0; i < arr.length; i++) {
  const { cost, isNew = false, isCost = true } = arr[i]
  if (isNew) newCost100 += cost * 100
  else lastLeft100 += cost * 100
  allCost100 += isCost ? cost * 100 : 0
  left100 += cost * 100
}
const left = left100 / 100
const newCost = newCost100 / 100
const allCost = allCost100 / 100
const lastLeft = lastLeft100 / 100
console.log('===============================')
console.log(`到目前所有花费${allCost * -1}`)
console.log('===============================')
console.log(`本次共花费${newCost * -1}`)
console.log(`上次结余${lastLeft}`)
console.log(`目前剩余${left}`)
console.log('===============================')

const wenan1 = `大家上午/下午好，公示下班费情况`
let strArr = arr.reduce((prev, next) => {
  if (next.isNew) {
    const { name, cost} = next
    prev += `${name}(${cost}),`
  }
  return prev
}, '')
let a = '集体购买作业本(120)，打印7套语文试卷(65)，打印19套数学试卷(148)，共花费333，上次结余4220.51，目前剩余3887.51～'
const wenan2 = `${strArr}本次共花费${newCost * -1}，上次结余${lastLeft}，目前剩余${left}～感谢韩悦希妈妈[强][强][强]`

console.log(wenan1)
console.log(wenan2)






















































