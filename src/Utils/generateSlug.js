import React from 'react'

const generateSlug = (title) => {
  return title.toLowerCase().trim().split(" ").filter(Boolean).join("-");
}

export default generateSlug
