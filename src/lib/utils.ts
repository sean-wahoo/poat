export const c = (...names: (string | undefined | null)[]) => {
  return names.reduce((prev, curr) => `${prev} ${curr}`, '') as string
}

export const getDicebearImage = (name: string) => {
  const imageUrl = new URL(`${process.env.DICEBEAR_URL}`)
  imageUrl.searchParams.set('seed', name)
  imageUrl.searchParams.set('size', '64')
  return imageUrl.href;
}
