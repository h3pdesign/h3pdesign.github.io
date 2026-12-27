// MapHistory was renamed to Orbiseum. Old links keep their path, query and hash. The new address is set only here.
{
  const target='https://orbiseum.com/',old='/MapHistory/'
  if(location.pathname.startsWith(old))location.replace(target+location.pathname.slice(old.length)+location.search+location.hash)
}
