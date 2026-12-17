"""Banner ASCII "Secure Me" untuk tampilan awal CLI."""
import shutil
import sys

# Lebar terminal minimal agar banner tidak patah baris.
LEBAR_MINIMAL = 100  # banner "Secure Me"

BANNER = r"""
 ░████████                                                                 ░██     ░██
 ██     ░██                                                                 ░████ ░████
 ██           ░██████     ░████████ ░██     ░██ ░██ ░██████   ░██████       ░██ ░██ ░██   ░██████
 ░██████   ░██     ░██ ░██         ░██     ░██ ░████       ░██     ░██     ░██ ░██ ░██ ░██     ░██
       ░██ ░██████████ ░██         ░██     ░██ ░██         ░██████████     ░██     ░██ ░██████████
 ██     ░██ ░██         ░██         ░██     ░██ ░██         ░██             ░██     ░██ ░██
 ░████████   ░████████   ░████████   ░████████ ░██           ░████████     ░██     ░██   ░████████
"""

BANNER_RINGKAS = "=== Secure Me ==="

# Judul versi besar (font figlet "fraktur", sekitar 276 kolom). Nonaktif secara bawaan;
# ubah PAKAI_JUDUL_BESAR menjadi True bila terminal selebar itu.
PAKAI_JUDUL_BESAR = False
JUDUL_ART_BESAR = (
    '      ...                             ..                                                                                 .                                                  ...                                                                                             ..',
    '   xH88"`~ .x8X      ..         . uW8"                                          .xHL           ..                       @88>                                            .x888888hx    :                                                                                   dF',
    ' :8888   .f"8888Hf  @L          `t888                     .u    .            .-`8888hxxx~     @L                        %8P                 u.    u.                   d88888888888hxx                   u.      .u    .                                       .u    .   \'88bu.',
    ':8888>  X8L  ^""`  9888i   .dL   8888   .        .u     .d88B :@8c        .H8X  `%888*"      9888i   .dL       uL        .         .u     x@88k u@88c.      .u        8" ... `"*8888%`        .    ...ue888b   .d88B :@8c       .u          .         u      .d88B :@8c  \'*88888bu',
    'X8888  X888h       `Y888k:*888.  9888.z88N    ud8888.  ="8888f8888r       888X     ..x..     `Y888k:*888.  .ue888Nc..  .@88u    ud8888.  ^"8888""8888"   ud8888.     !  "   ` .xnxx.     .udR88N   888R Y888r ="8888f8888r   ud8888.   .udR88N     us888u.  ="8888f8888r   ^"*8888N',
    '88888  !88888.       888E  888I  9888  888E :888\'8888.   4888>\'88"       \'8888k .x8888888x     888E  888I d88E`"888E` \'\'888E` :888\'8888.   8888  888R  :888\'8888.    X X   .H8888888%:  <888\'888k  888R I888>   4888>\'88"  :888\'8888. <888\'888k .@88 "8888"   4888>\'88"   beWE "888L',
    '88888   %88888       888E  888I  9888  888E d888 \'88%"   4888> \'          ?8888X    "88888X    888E  888I 888E  888E    888E  d888 \'88%"   8888  888R  d888 \'88%"    X \'hn8888888*"   > 9888 \'Y"   888R I888>   4888> \'    d888 \'88%" 9888 \'Y"  9888  9888    4888> \'     888E  888E',
    '88888 \'> `8888>      888E  888I  9888  888E 8888.+"      4888>             ?8888X    \'88888>   888E  888I 888E  888E    888E  8888.+"      8888  888R  8888.+"       X: `*88888%`     ! 9888       888R I888>   4888>      8888.+"    9888      9888  9888    4888>       888E  888E',
    "`8888L %  ?888   !   888E  888I  9888  888E 8888L       .d888L .+       H8H %8888     `8888>   888E  888I 888E  888E    888E  8888L        8888  888R  8888L         '8h.. ``     ..x8> 9888      u8888cJ888   .d888L .+   8888L      9888      9888  9888   .d888L .+    888E  888F",
    ' `8888  `-*""   /   x888N><888\' .8888  888" \'8888c. .+  ^"8888*"       \'888> 888"      8888   x888N><888\' 888& .888E    888&  \'8888c. .+  "*88*" 8888" \'8888c. .+     `88888888888888f  ?8888u../  "*888*P"    ^"8888*"    \'8888c. .+ ?8888u../ 9888  9888   ^"8888*"    .888N..888',
    '   "888.      :"     "88"  888   `%888*%"    "88888%       "Y"          "8` .8" ..     88*     "88"  888  *888" 888&    R888"  "88888%      ""   \'Y"    "88888%        \'%8888888888*"    "8888P\'     \'Y"          "Y"       "88888%    "8888P\'  "888*""888"     "Y"       `"888*""',
    '     `""***~"`             88F      "`         "YP\'                        `  x8888h. d*"            88F   `"   "888E    ""      "YP\'                     "YP\'            ^"****""`        "P\'                                "YP\'       "P\'     ^Y"   ^Y\'                   ""',
    '                          98"                                                !""*888%~              98"   .dWi   `88E',
    '                        ./"                                                  !   `"  .            ./"     4888~  J8%',
    '                       ~`                                                    \'-....:~            ~`        ^"===*"`',
)
LEBAR_JUDUL_BESAR = max(len(baris) for baris in JUDUL_ART_BESAR)

# Judul versi kecil (font figlet "small", 5 baris x 95 kolom): dipakai secara bawaan.
JUDUL_ART_KECIL = (
    '  ___     _               _  _           _                ___                                _',
    ' / __|  _| |__  ___ _ _  | || |_  _ __ _(_)___ _ _  ___  / __| __ ___ _ _ ___ __ __ _ _ _ __| |',
    "| (_| || | '_ \\/ -_) '_| | __ | || / _` | / -_) ' \\/ -_) \\__ \\/ _/ _ \\ '_/ -_) _/ _` | '_/ _` |",
    ' \\___\\_, |_.__/\\___|_|   |_||_|\\_, \\__, |_\\___|_||_\\___| |___/\\__\\___/_| \\___\\__\\__,_|_| \\__,_|',
    '     |__/                      |__/|___/',
)
LEBAR_JUDUL_KECIL = max(len(baris) for baris in JUDUL_ART_KECIL)
JUDUL_RINGKAS = "Cyber Hygiene Scorecard"


def tampilkan_banner() -> None:
    """Cetak banner Secure Me, lalu judul aplikasi di bawahnya.

    Memakai versi ringkas bila terminal sempit atau tidak mendukung Unicode.
    """
    lebar = shutil.get_terminal_size(fallback=(120, 24)).columns
    try:
        if lebar < LEBAR_MINIMAL:
            print(BANNER_RINGKAS)
            print(JUDUL_RINGKAS)
            return
        print(BANNER)
        if PAKAI_JUDUL_BESAR and lebar >= LEBAR_JUDUL_BESAR:
            print("\n".join(JUDUL_ART_BESAR))
        elif lebar >= LEBAR_JUDUL_KECIL:
            print("\n".join(JUDUL_ART_KECIL))
        else:
            print(JUDUL_RINGKAS)
    except UnicodeEncodeError:
        # Konsol lama (mis. cp1252) tidak bisa mencetak karakter blok.
        print(BANNER_RINGKAS)
        print(JUDUL_RINGKAS)
