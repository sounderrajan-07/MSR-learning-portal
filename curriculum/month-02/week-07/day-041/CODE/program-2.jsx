if (loading) return <p>Loading courses...</p>;
if (error) return <p role="alert">Error: {error}</p>;
if (!courses.length) return <p>No courses available.</p>;
