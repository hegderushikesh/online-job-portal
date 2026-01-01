import Navbar from "./components/Navbar/Navbar.jsx"
import Header from "./components/Header/Header.jsx"
import SearchBar from "./components/SearchBar/SearchBar.jsx"
import JobCard from "./components/JobCard/JobCard.jsx"
// import jobData from "./JobDummyData"
import { useEffect, useState } from "react"
import { collection, query, orderBy, where, getDocs } from "firebase/firestore/lite";
import {db} from "./firebase.config"

function App() {
  const [jobs, setJobs] = useState([]);
  const [customSearch, setCustomSearch] = useState(false);

  const fetchJobs = async() => {
    setCustomSearch(false);
    const tempJobs = []
    const jobsRef = collection(db, "jobs");
    const q = query(jobsRef, orderBy("postedOn", "desc"));
    const req = await getDocs(q);

    req.forEach((job) => {
      // console.log(doc.id, " => ", doc.data());
      const jobData = job.data();
      tempJobs.push({
        ...jobData,
        id: job.id,
        postedOn: jobData.postedOn?.toDate ? jobData.postedOn.toDate() : jobData.postedOn
      })
    });
    setJobs(tempJobs);
  }

  const fetchJobsCustom = async(jobCriteria) => {
    setCustomSearch(true);
    const tempJobs = []
    const jobsRef = collection(db, "jobs");
    
    // Build query conditions only for non-empty values
    const conditions = [];
    if (jobCriteria.type) conditions.push(where("type", "==", jobCriteria.type));
    if (jobCriteria.title) conditions.push(where("title", "==", jobCriteria.title));
    if (jobCriteria.experience) conditions.push(where("experience", "==", jobCriteria.experience));
    if (jobCriteria.location) conditions.push(where("location", "==", jobCriteria.location));
    conditions.push(orderBy("postedOn", "desc"));
    
    const q = query(jobsRef, ...conditions);
    const req = await getDocs(q);

    req.forEach((job) => {
      // console.log(doc.id, " => ", doc.data());
      const jobData = job.data();
      tempJobs.push({
        ...jobData,
        id: job.id,
        postedOn: jobData.postedOn?.toDate ? jobData.postedOn.toDate() : jobData.postedOn
      })
    });
    setJobs(tempJobs);
  }


  useEffect(() => {
    fetchJobs()
  },[])


  return (
    <div>
      <Navbar />
      <Header />
      <SearchBar fetchJobsCustom={fetchJobsCustom}/>
      {customSearch && 
        <button onClick={fetchJobs} className="flex pl-[1250px] mb-2">
          <p className="bg-blue-500 px-10 py-2 rounded-md text-white">Clear Filters</p>
        </button>
      }
      {jobs.map((job)=> (
        <JobCard key={job.id} {...job}/>
      ))}
    </div>
  )
}

export default App