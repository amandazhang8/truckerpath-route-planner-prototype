#!/usr/bin/env python3
"""Assemble index.html: live chrome/main/footer segments + prototype result screen."""
import pathlib

ROOT = pathlib.Path(__file__).parent
tpl = (ROOT / 'index.template.html').read_text()

header = pathlib.Path('/tmp/seg_header_local.html').read_text()
main = pathlib.Path('/tmp/seg_main_local.html').read_text().replace(' type=text required ', ' type=text ')
footer = pathlib.Path('/tmp/seg_footer_local.html').read_text()

out = (tpl.replace('<!--@HEADER@-->', header)
          .replace('<!--@MAIN@-->', main)
          .replace('<!--@FOOTER@-->', footer))
(ROOT / 'index.html').write_text(out)
print('built', len(out), 'bytes')
