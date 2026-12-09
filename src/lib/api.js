export const fetchTutors = async () => {

  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/tutors`)
  const data = await res.json()
  return data || [];
}

export const featuredTutors = async () => {

  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/featuredtutors`)
  const data = await res.json()
  return data || [];
}

export const tutorDetails = async (id, token) => {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/tutors/${id}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  if (!res.ok) {
    const errorData = await res.json();

    throw new Error(
      `Status: ${res.status} - ${errorData.message || "Unknown error"}`
    );
  }

  return res.json();
};

export const createBooking = async (bookingData, token) => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/bookings`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(bookingData),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to book session.");
  }

  return data;
};

export const getMyBookings = async (email, token) => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/bookings?email=${email}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Failed to fetch bookings");
  return data;
};

export const cancelBooking = async (bookingId, token) => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/bookings/${bookingId}`, {
    method: "PATCH",
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Failed to cancel booking");
  return data;
};

//create tutor
export const createTutor = async (tutorData, token) => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/tutors`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(tutorData),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to add tutor.");
  }

  return data;
};


export const getMyTutors = async (token) => {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/my-tutors`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to fetch your tutors.");
  }

  return data;
};


export const updateTutor = async (tutorId, tutorData, token) => {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/tutors/${tutorId}`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(tutorData),
    }
  );

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to update tutor.");
  }

  return data;
};

export const deleteTutor = async (tutorId, token) => {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/tutors/${tutorId}`,
    {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to delete tutor.");
  }

  return data;
};