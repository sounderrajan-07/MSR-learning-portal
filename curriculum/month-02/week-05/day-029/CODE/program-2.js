async function loadProfile() {
  let loading = true;
  try {
    const data = await Promise.resolve({ name: 'MSR Student' });
    console.log('Loaded:', data.name);
  } catch (err) {
    console.error(err.message);
  } finally {
    loading = false;
  }
}
loadProfile();
