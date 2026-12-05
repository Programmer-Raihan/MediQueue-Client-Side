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

export const tutorDetails = async (id) => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/tutors/${id}`)
  if (!res.ok) {
    throw new Error('Failed to fetch tutors, try again later')
  }
  return res.json()
}