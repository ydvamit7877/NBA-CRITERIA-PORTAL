import React, { useEffect, useState } from "react";
import "./criterion1.css";
import AOS from "aos";
import "aos/dist/aos.css";

import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

const Criterion2: React.FC = () => {

const [courses,setCourses] = useState<any[]>(()=>{
const saved = localStorage.getItem("courses");
return saved ? JSON.parse(saved) : [
{code:"",title:"",L:"",T:"",P:"",hours:"",credits:""}
];
});

const [components,setComponents] = useState<any[]>(()=>{
const saved = localStorage.getItem("components");
return saved ? JSON.parse(saved) : [
{name:"Basic Sciences",hours:"",credits:""},
{name:"Engineering Sciences",hours:"",credits:""},
{name:"Humanities and Social Sciences",hours:"",credits:""},
{name:"Program Core",hours:"",credits:""},
{name:"Program Electives",hours:"",credits:""},
{name:"Open Electives",hours:"",credits:""},
{name:"Projects",hours:"",credits:""},
{name:"Internships/Seminars",hours:"",credits:""}
];
});

const [evidences,setEvidences] = useState<any[]>(()=>{
const saved = localStorage.getItem("evidenceList");
return saved ? JSON.parse(saved) : [];
});

useEffect(()=>{
AOS.init({duration:1000,once:true});
},[]);

useEffect(()=>{
localStorage.setItem("courses",JSON.stringify(courses));
localStorage.setItem("components",JSON.stringify(components));
localStorage.setItem("evidenceList",JSON.stringify(evidences));
},[courses,components,evidences]);

const updateCourse=(index:number,field:string,value:string)=>{
const updated=[...courses];
(updated[index] as any)[field]=value;
setCourses(updated);
}

const updateComponent=(index:number,field:string,value:string)=>{
const updated=[...components];
(updated[index] as any)[field]=value;
setComponents(updated);
}

const addCourseRow=()=>{
setCourses([...courses,{code:"",title:"",L:"",T:"",P:"",hours:"",credits:""}]);
}
const deleteCourseRow=(index:number)=>{
const updated=[...courses];
updated.splice(index,1);
setCourses(updated);
}

const totalCredits = components.reduce((sum,item)=> sum + Number(item.credits||0),0);
const totalHours = components.reduce((sum,item)=> sum + Number(item.hours||0),0);

const calculatePercent=(credits:number)=>{
if(totalCredits===0) return 0;
return ((credits/totalCredits)*100).toFixed(2);
};

const chartData = {
labels: components.map(item=>item.name),
datasets:[{
data: components.map(item=>Number(item.credits||0)),
backgroundColor:[
"#4CAF50","#2196F3","#FFC107","#9C27B0",
"#FF5722","#795548","#3F51B5","#009688"
]
}]
};

const handleUpload=(e:any)=>{
const files = Array.from(e.target.files);

const newFiles = files.map((file:any)=>({
name:file.name,
url:URL.createObjectURL(file),
date:new Date().toLocaleDateString(),
time:new Date().toLocaleTimeString()
}));

setEvidences([...evidences,...newFiles]);
}

const deleteEvidence=(index:number)=>{
const updated=[...evidences];
updated.splice(index,1);
setEvidences(updated);
}

return(

<div className="criterion-page">

<h1 className="title">
Program Curriculum and Teaching – Learning Processes
</h1>


{/* 2.1.1 */}

<div className="info-box">

<h2>2.1.1 Process for Designing the Program Curriculum</h2>

<p>
The curriculum is designed through consultation with faculty members,
industry experts, alumni and academic committees. Stakeholder feedback
helps ensure that the curriculum remains aligned with technological
developments and industry expectations.
</p>

<p>
The curriculum structure is reviewed by the Board of Studies and
approved by the Academic Council before implementation.
</p>

</div>


{/* 2.1.2 */}

<h2 className="section-title">2.1.2 Structure of Curriculum</h2>

<div className="table-container">

<table>

<thead>
<tr>
<th>Course Code</th>
<th>Course Title</th>
<th>L</th>
<th>T</th>
<th>P</th>
<th>Total Hours</th>
<th>Credits</th>
<th>Remove</th>
</tr>
</thead>
<tbody>

{courses.map((course,i)=>(

<tr key={i}>

<td><input value={course.code} onChange={(e)=>updateCourse(i,"code",e.target.value)}/></td>
<td><input value={course.title} onChange={(e)=>updateCourse(i,"title",e.target.value)}/></td>
<td><input value={course.L} onChange={(e)=>updateCourse(i,"L",e.target.value)}/></td>
<td><input value={course.T} onChange={(e)=>updateCourse(i,"T",e.target.value)}/></td>
<td><input value={course.P} onChange={(e)=>updateCourse(i,"P",e.target.value)}/></td>
<td><input value={course.hours} onChange={(e)=>updateCourse(i,"hours",e.target.value)}/></td>
<td><input value={course.credits} onChange={(e)=>updateCourse(i,"credits",e.target.value)}/></td>
<td>
<button
className="upload-btn"
onClick={()=>deleteCourseRow(i)}
>
❌
</button>
</td>
</tr>

))}


</tbody>

</table>

<button className="upload-btn" onClick={addCourseRow}>
Add Row
</button>

</div>


{/* 2.1.3 */}

<h2 className="section-title">2.1.3 Curriculum Components</h2>

<div className="table-container">

<table>

<thead>
<tr>
<th>Course Component</th>
<th>% of Credits</th>
<th>Total Contact Hours</th>
<th>Total Credits</th>
</tr>
</thead>

<tbody>

{components.map((item,i)=>(

<tr key={i}>

<td>{item.name}</td>

<td>{calculatePercent(Number(item.credits||0))}%</td>

<td><input value={item.hours} onChange={(e)=>updateComponent(i,"hours",e.target.value)}/></td>

<td><input value={item.credits} onChange={(e)=>updateComponent(i,"credits",e.target.value)}/></td>

</tr>

))}

</tbody>

</table>

<div><b>Total Contact Hours :</b> {totalHours}</div>
<div><b>Total Credits :</b> {totalCredits}</div>

</div>


{/* Chart */}

<h2 className="section-title">Curriculum Distribution Chart</h2>

<div style={{width:"420px",margin:"auto"}}>
<Pie data={chartData}/>
</div>


{/* 2.2 */}

<div className="info-box">

<h2>2.2 Teaching Learning Processes</h2>

<p>
The teaching-learning process adopted by the department focuses on
enhancing conceptual understanding, practical skills and professional
competence among students. Faculty members employ a combination of
traditional lectures, laboratory experiments, tutorials and
project-based learning to ensure effective knowledge transfer.
</p>

<p>
Modern teaching methodologies such as collaborative learning,
problem-solving sessions and technology-enabled instruction are
incorporated into the academic process. Continuous evaluation and
student feedback help improve the quality of teaching and learning.
</p>

</div>


<div className="info-box">

<h2>2.2.1 Processes to Improve Quality of Teaching and Learning</h2>

<p>
The department continuously works towards improving the quality of
teaching by adopting innovative pedagogical practices. Faculty members
use interactive teaching techniques such as case studies, group
discussions and problem-based learning to make classroom sessions more
engaging and effective.
</p>

<p>
Use of multimedia presentations, simulation tools and digital learning
resources enhances the understanding of complex engineering concepts.
Regular academic reviews and feedback collected from students help
identify areas for improvement in the teaching process.
</p>

</div>


<div className="info-box">

<h2>2.2.2 Quality of End Semester Examination, Question Papers and Evaluation</h2>

<p>
The examination and evaluation system is designed to assess various
levels of learning such as knowledge, application and analytical
abilities. Question papers are prepared in accordance with course
outcomes and program outcomes to ensure proper alignment with academic
objectives.
</p>

<p>
Multiple assessment tools including internal tests, assignments,
laboratory assessments and end semester examinations are used to
evaluate student performance. The evaluation process ensures
transparency, fairness and timely feedback for academic improvement.
</p>

</div>

<div className="info-box">

<h2>2.2.3 Quality of Student Projects</h2>

<p>
Student projects play an important role in developing practical
knowledge and problem-solving abilities. Students are encouraged to
undertake projects that address real-world engineering problems and
promote innovation and research-oriented thinking.
</p>

<p>
Projects are carried out under the guidance of faculty members and are
evaluated through periodic reviews, demonstrations and final
presentations. This process helps students apply theoretical knowledge
to practical engineering applications.
</p>

</div>

<div className="info-box">

<h2>2.2.4 Initiatives Related to Industry Interaction</h2>

<p>
Industry interaction activities are organized regularly to provide
students with exposure to real industrial environments and current
technological developments. Guest lectures, expert talks and
industrial visits are conducted to bridge the gap between academic
learning and industry requirements.
</p>

<p>
Collaboration with industry professionals also helps students
understand practical engineering challenges and enhances their
employability skills.
</p>

</div>


<div className="info-box">

<h2>2.2.5 Initiatives Related to Industry Internship and Summer Training</h2>

<p>
The institution encourages students to undertake internships and
summer training programs in reputed industries, research organizations
and technology companies. These internships provide students with
practical exposure to industrial processes and professional work
environments.
</p>

<p>
Through internships, students develop technical skills, teamwork
abilities and professional ethics that prepare them for successful
engineering careers.
</p>

</div>


{/* Evidence */}

<h2 className="section-title">Upload Evidence</h2>

<div className="upload-box">
<input type="file" multiple onChange={handleUpload}/>
</div>

<div className="info-box">
<h3>Total Evidence Uploaded : {evidences.length}</h3>
</div>

<table className="table-container">

<thead>
<tr>
<th>File</th>
<th>Date</th>
<th>Time</th>
<th>Preview</th>
<th>Download</th>
<th>Delete</th>
</tr>
</thead>

<tbody>

{evidences.map((item,i)=>(

<tr key={i}>

<td>{item.name}</td>
<td>{item.date}</td>
<td>{item.time}</td>

<td><a href={item.url} target="_blank">👁</a></td>

<td><a href={item.url} download>⬇</a></td>

<td>
<button className="upload-btn"
onClick={()=>deleteEvidence(i)}>
❌
</button>
</td>

</tr>

))}

</tbody>

</table>

</div>

)

}

export default Criterion2