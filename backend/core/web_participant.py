from core.database import supabase


def buat_kode_peserta_website() -> str:
    """
    Menghasilkan kode peserta website melalui PostgreSQL Sequence.
    """
    if supabase is None:
        raise RuntimeError("Konfigurasi Supabase belum tersedia")

    response = supabase.rpc("generate_participant_code").execute()

    kode = response.data

    if not isinstance(kode, str):
        raise RuntimeError("Supabase mengembalikan kode peserta yang tidak valid")

    return kode