(() => {
  const form = document.querySelector(".formulir-individu");
  if (!form) {
    return;
  }

  const jumlahDiambil = form.querySelector("[data-jumlah-diambil]");
  const jumlahLulus = form.querySelector("[data-jumlah-lulus]");
  if (
    !(jumlahDiambil instanceof HTMLInputElement)
    || !(jumlahLulus instanceof HTMLInputElement)
  ) {
    return;
  }

  const batasMaksimalAwal = Number(jumlahLulus.max);
  const perbaruiBatasLulus = () => {
    const nilaiDiambil = jumlahDiambil.valueAsNumber;
    const nilaiLulus = jumlahLulus.valueAsNumber;

    jumlahLulus.max = Number.isFinite(nilaiDiambil)
      ? String(Math.min(batasMaksimalAwal, nilaiDiambil))
      : String(batasMaksimalAwal);
    jumlahLulus.setCustomValidity(
      Number.isFinite(nilaiDiambil)
        && Number.isFinite(nilaiLulus)
        && nilaiLulus > nilaiDiambil
        ? "Jumlah mata kuliah yang lulus tidak boleh melebihi jumlah yang diambil."
        : "",
    );
  };

  jumlahDiambil.addEventListener("input", perbaruiBatasLulus);
  jumlahLulus.addEventListener("input", perbaruiBatasLulus);
  perbaruiBatasLulus();
})();
