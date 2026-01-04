const API = import.meta.env.VITE_API;

/** Fetches an array of activities from the API. */
export async function getActivities() {
  try {
    const response = await fetch(API + "/activities");
    const result = await response.json();
    return result;
  } catch (e) {
    console.error(e);
    return [];
  }
}

/**
 * Sends a new activity to the API to be created.
 * A valid token is required.
 */
export async function createActivity(token, activity) {
  if (!token) {
    throw Error("You must be signed in to create an activity.");
  }

  const response = await fetch(API + "/activities", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + token,
    },
    body: JSON.stringify(activity),
  });

  if (!response.ok) {
    const result = await response.json();
    throw Error(result.message);
  }
}


export const deleteActivity = async (activityId, currUserId, token) => {
  // get that single activity
  const resp = await fetch(API + `/activities/${activityId}`);
  const activityObj = await resp.json();

  // if the creatorId matches the currUserId, delete it
  if(activityObj.creatorId === currUserId) {
    const delResp = await fetch(API + `/activities/${activityId}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      }
    });
  } else {
    throw Error("You must be the creator of an activity to delete it.")
  }
}
