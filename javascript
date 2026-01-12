<script>
function togglePeek(id) {
  const target = document.getElementById(`peek-${id}`);
  const all = document.querySelectorAll('.room-peek');

  all.forEach(item => {
    if (item !== target) {
      item.classList.remove('active');
    }
  });

  target.classList.toggle('active');
}
</script>
