import { useState,useEffect } from "react";
import Course from "./Course.jsx";
import useFetch from "./useFetch.jsx";

function CourseList() {
  let [courseData, error] = useFetch("http://localhost:3000/course");
  let [courses, setCourses] = useState(null);
  useEffect(() => {
    setCourses(courseData);
  }, [courseData]);
  function deleteCourse(name) {
    let newCourses = courses.filter((course) => course.name != name);
    setCourses(newCourses);
  }
  if (!courses) {
    return (
      <>
        {!error && <p>Loading stuff...🚂🚂</p>}
        {error && <p>{error}</p>}
      </>
    );
  }
  const courselists = courses.map((x, iterator) => (
    <Course
      key={iterator}
      name={x.name}
      content={x.content}
      image={x.image}
      delete={deleteCourse}
    />
  ));
  return <div className="coursesList">{courselists}</div>;
}
export default CourseList;
