import { useParams, useNavigate } from 'react-router-dom';
export function LessonViewer() {
  const { courseId, lessonId } = useParams();
  const navigate = useNavigate();
  return <button onClick={() => navigate(`/courses/${courseId}`)}>Back to {lessonId}</button>;
}
