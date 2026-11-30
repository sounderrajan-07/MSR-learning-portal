function ThemeSwitch() {
  const { dark, toggle } = useTheme();
  return <button onClick={toggle}>{dark ? 'Dark' : 'Light'}</button>;
}
