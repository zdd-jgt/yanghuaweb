import { config } from "dotenv";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { drizzle } from "drizzle-orm/node-postgres";
import { sql } from "drizzle-orm";

import * as schema from "./schema/index.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
config({ path: resolve(__dirname, "../../../apps/server/.env") });

if (!process.env.DATABASE_URL) {
	console.error("DATABASE_URL environment variable is not set.");
	process.exit(1);
}

const db = drizzle(process.env.DATABASE_URL, { schema });

const seedData = [
	{
		name: "绿萝",
		type: "观叶植物",
		difficulty: "简单",
		light: "散射光",
		water: "3-5天一次",
		temperature: "18-28℃",
		description:
			"绿萝是天南星科麒麟叶属植物，喜阴耐旱，适合室内养殖，能有效吸收甲醛等有害物质，是最常见的室内绿植之一。",
		image: "https://images.unsplash.com/photo-1593691509543-c55fb32d6a53?w=400",
		tips: ["不要暴晒", "保持湿润"],
	},
	{
		name: "仙人掌",
		type: "多肉植物",
		difficulty: "简单",
		light: "全日照",
		water: "7-10天一次",
		temperature: "20-35℃",
		description:
			"仙人掌是仙人掌科植物，极度耐旱，适合懒人种植，品种繁多，形态各异，是极佳的多肉入门选择。",
		image: "https://images.unsplash.com/photo-1509225770129-c9b0b2e3c6e6?w=400",
		tips: ["少浇水", "多晒太阳"],
	},
	{
		name: "玫瑰",
		type: "开花植物",
		difficulty: "中等",
		light: "全日照",
		water: "2-3天一次",
		temperature: "15-25℃",
		description:
			"玫瑰是蔷薇科蔷薇属植物，花色丰富，香气浓郁，被誉为花中皇后，是表达爱意的经典花卉。",
		image: "https://images.unsplash.com/photo-1547619292-fe56e3f5eb5b?w=400",
		tips: ["定期修剪", "注意通风"],
	},
	{
		name: "龟背竹",
		type: "观叶植物",
		difficulty: "简单",
		light: "散射光",
		water: "5-7天一次",
		temperature: "18-28℃",
		description:
			"龟背竹是天南星科龟背竹属植物，叶片独特具有开裂孔洞，北欧风格装饰必备，ins网红植物。",
		image: "https://images.unsplash.com/photo-1573306416575-1ef6c89b7e1f?w=400",
		tips: ["避免直射", "叶面喷水"],
	},
	{
		name: "多肉拼盘",
		type: "多肉植物",
		difficulty: "简单",
		light: "散射光",
		water: "10-15天一次",
		temperature: "15-28℃",
		description:
			"多肉拼盘是将多种多肉植物组合种植，色彩丰富形态可爱，是最受欢迎的多肉种植方式之一。",
		image: "https://images.unsplash.com/photo-1501286353178-1ec881214838?w=400",
		tips: ["控制浇水", "保持通风"],
	},
	{
		name: "蝴蝶兰",
		type: "开花植物",
		difficulty: "困难",
		light: "散射光",
		water: "5-7天一次",
		temperature: "18-28℃",
		description:
			"蝴蝶兰是兰科蝴蝶兰属植物，花形似蝴蝶飞舞，色彩艳丽花期长，是高档室内观赏花卉。",
		image: "https://images.unsplash.com/photo-1599419470271-211a5f7b1d4a?w=400",
		tips: ["保持湿度", "避免积水"],
	},
	{
		name: "常春藤",
		type: "室内植物",
		difficulty: "简单",
		light: "散射光",
		water: "3-5天一次",
		temperature: "15-25℃",
		description:
			"常春藤是五加科常春藤属植物，叶片四季常青，攀援生长，具有良好的空气净化能力。",
		image: "https://images.unsplash.com/photo-1593691509543-c55fb32d6a53?w=400",
		tips: ["定期修剪", "保持湿润"],
	},
	{
		name: "发财树",
		type: "室内植物",
		difficulty: "简单",
		light: "散射光",
		water: "7-10天一次",
		temperature: "18-30℃",
		description:
			"发财树是木棉科瓜栗属植物，树干粗壮叶片翠绿，寓意财源广进，是办公室和家居常见的风水植物。",
		image: "https://images.unsplash.com/photo-1597055188291-a8d7c7223d62?w=400",
		tips: ["避免暴晒", "控制浇水"],
	},
	{
		name: "月季",
		type: "室外植物",
		difficulty: "中等",
		light: "全日照",
		water: "1-2天一次",
		temperature: "15-28℃",
		description:
			"月季是蔷薇科蔷薇属植物，花期长品种多，被誉为花中皇后，是中国十大名花之一。",
		image: "https://images.unsplash.com/photo-1588627388440-e366d120a941?w=400",
		tips: ["定期施肥", "防治病虫害"],
	},
	{
		name: "桂花",
		type: "室外植物",
		difficulty: "中等",
		light: "全日照",
		water: "2-3天一次",
		temperature: "15-30℃",
		description:
			"桂花是木樨科木樨属植物，秋季开花香气袭人，可食用可泡茶，是中国传统名花之一。",
		image: "https://images.unsplash.com/photo-1591723982460-5f5e0a2c3430?w=400",
		tips: ["喜酸性土壤", "秋季开花"],
	},
];

async function main() {
	try {
		const result = await db
			.select({ count: sql<number>`count(*)::int` })
			.from(schema.flower);
		const count = result[0]?.count ?? 0;

		if (count > 0) {
			console.log(`数据库已有 ${count} 条花卉数据，跳过种子数据插入。`);
			return;
		}

		await db.insert(schema.flower).values(seedData);
		console.log(`成功插入 ${seedData.length} 条花卉种子数据。`);
	} catch (error) {
		console.error("种子数据插入失败:", error);
		process.exit(1);
	}
}

await main();
