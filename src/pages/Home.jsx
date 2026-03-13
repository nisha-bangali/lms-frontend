import React, { useContext, useEffect, useState } from 'react'
import CourseCard from '../components/CourseCard';
import InputField from '../components/InputField';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { fetchAllCourses } from "../utils/fetchAllCourses";
import { AuthContext } from '../context/AuthContext';


const Home = () => {
    const [allCourses, setAllCourses] = useState([]);
    const { input } = useParams();
    const [inputVal, setInputVal] = useState("");
    const [searchParams, setSearchParams] = useSearchParams();
     const [filteredCourses, setFilteredCourses] = useState([])
    const query = searchParams.get("q") || "";

    const {url} = useContext(AuthContext)
  

    useEffect(() => {
        fetchAllCourses(url).then(data => {
            setAllCourses(data);
        }).catch((err) => {
            console.log(err);
        })
    }, [input])

    useEffect(() => {
        if (allCourses.length > 0) {
            const tempCourses = allCourses.slice();
            query
                ? setFilteredCourses(
                    tempCourses.filter(course =>
                        course.title.toLowerCase().includes(query.toLowerCase())
                        )
                    )
                : setFilteredCourses(tempCourses);
        }
    }, [allCourses, query]);

    const handleCourseRemoved = (id) => {
        setAllCourses((prev) => prev.filter((course) => course._id !== id));
    };

    return (
        <>
            <div>
                {/* Hero Section with Search */}
                <div className="w-full h-[90vh] min-h-screen flex flex-col items-center justify-center text-center px-6 bg-gradient-to-b from-blue-0 to-blue-100">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-blue-900 leading-tight">
                        Welcome to <span className="text-blue-600">My EduLearn Platform</span>
                    </h1>
                    <p className="text-gray-700 text-lg mt-4 max-w-2xl">
                        Discover interactive courses, expert mentors, and engaging content designed
                        to help you learn anytime, anywhere. Take the next step in your learning journey today.
                    </p>

                    {/* Search Bar */}
                    <InputField data={inputVal} setInput={setInputVal} setSearchParams={setSearchParams} />

                </div>
            </div>


            <div className="max-w-7xl mx-auto px-6 py-10">
                <h1 className="text-3xl font-bold text-gray-900 mb-6">Interested Courses</h1>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {
                        (allCourses && allCourses.length > 0) ? (
                            allCourses?.map((course) => (
                                // console.log(course)
                                <CourseCard key={course._id} course={course} onCourseRemoved={handleCourseRemoved} />
                            ))
                        ) : (
                            <p>Loading...</p>
                        )
                    }
                </div>
                <div className="mt-6 flex justify-center">
                    <button className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition shadow-md">
                        <Link to="/courses">View All Courses →</Link>
                    </button>
                </div>
            </div>
        </>

    )
}

export default Home
