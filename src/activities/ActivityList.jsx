import { useState } from "react";
import { useAuth } from "../auth/AuthContext.jsx";
import { deleteActivity } from "../api/activities.js";

export default function ActivityList({ activities, syncActivities }) {
  const { token, currUser } = useAuth();

  const [error, setError] = useState(null);

  const tryDeleteActivity = async (activityId, currUserId) => {
    setError(null);
    try {
      await deleteActivity(activityId, currUserId, token);
      await syncActivities();
    } catch(e) {
      setError({id: activityId, message: e.message});
    }
  }
  return (
    <ul>
      {activities.map((activity) => (
        <li key={activity.id}>{activity.name}
          {
            token ?
              (<p><button onClick={() => tryDeleteActivity(activity.id, currUser.id)}>Delete</button></p>) :
              (<></>)
          }
          {
            (error && (error.id === activity.id)) ?
              <p role="alert">{error.message}</p> :
              <></>
          }
        </li>
      ))}
    </ul>
  );
}
