// Central image registry — swap these URLs for your own assets
// (e.g. put files in /public/images and use '/images/solar.jpg').
// Every image sits on a blue gradient frame, so the layout still looks
// right if a remote image fails to load.
const u = (id, w = 1200) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`

export const images = {
  solarRoof: u('photo-1509391366360-2e959784a276'),
  turbine: u('photo-1532601224476-15c79f2f7a51'),
  windFarm: u('photo-1466611653911-95081537e5b7'),
  solarField: u('photo-1508514177221-188b1cf16e9d'),
  commercial: u('photo-1486406146926-c627a92ad1ab', 1400),
  campus: u('photo-1497366216548-37526070297c', 1400),
  industrial: u('photo-1581091226825-a6a2a5aee158', 1400),
  datacenter: u('photo-1558494949-ef010cbdcc31', 1400),
}
