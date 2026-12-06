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