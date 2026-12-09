export const title = (string) => {
  const titles = {
    n: 'Name',
    b: 'Brightness',
    e: 'Enabled',
    s: 'Speed',
    l: 'Scale',
    i: 'Id',
  }
  let title = string in titles ? titles[string] : string
  return title.charAt(0).toUpperCase() + title.slice(1)
}

export const HEXToIntColor = (hexString) => parseInt(hexString.slice(1), 16)

// <input type="color"> only accepts exactly "#rrggbb", so keep leading zeros.
export const IntColorToHEX = (i) => `#${(i & 0xffffff).toString(16).padStart(6, '0')}`
