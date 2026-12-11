 "use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
const stages = [
 {title:"Гадаргууг бэлтгэх", body:"Гадаргууг шалгаж, сул хэсэг болон тэгш бус байдлыг засна. Тоос, тос болон бохирдлыг бүрэн цэвэрлэж, шаардлагатай бол үйлдвэрлэгчийн заасан суурь праймер хэрэглэнэ."},
 {title:"Материалыг бэлтгэх", body:"Савлагаа, холих харьцаа, шингэлэлт болон хэрэглэх нөхцөлийг тухайн бүтээгдэхүүний техникийн заавраас шалгана. Зөвхөн зааварт нийцүүлэн бэлтгэнэ."},
 {title:"Өнгөлгөө хийх", body:"Тохирох шпатель, өнхрүүш эсвэл шүршигчийг сонгож, үйлдвэрлэгчийн зөвлөсөн аргачлалаар жигд түрхэнэ. Хээ, бүтэц үүсгэхдээ ажлын талбайд ижил техник баримтална."},
 {title:"Хатаах ба арчлах", body:"Хатаах хугацаанд температур, чийгшил болон агааржуулалтын зааврыг мөрдөнө. Бүрэн хатсаны дараа арчилгаа, ашиглалтын зөвлөмжийг дагана."}
];
export default function ApplicationAccordion(){const [active,setActive]=useState<number|null>(0);return <div className="steps accordion">{stages.map((stage,i)=><section className={active===i?"accordion-item open":"accordion-item"} key={stage.title}><button type="button" className="accordion-trigger" aria-expanded={active===i} onClick={()=>setActive(active===i?null:i)}><b>0{i+1}</b><span>{stage.title}</span><ChevronDown size={18}/></button>{active===i&&<div className="accordion-panel"><p>{stage.body}</p></div>}</section>)}</div>}
