import React from 'react'

const page = async ({ params }) => {
    const { encrypted_id } = await params;
    console.log("params", encrypted_id);
  return (
    <div>
      verify email
    </div>
  )
}

export default page
