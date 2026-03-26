# PDF to DOCX Converter

A Python utility to convert PDF files (all pages or specific pages) to Word (.docx) format.

## Features

- Convert all pages or select specific page ranges
- Preserves text formatting, tables, and images
- Supports batch conversion of multiple PDFs
- Command-line interface for easy usage

## Installation

```bash
pip install -r requirements.txt
```

## Usage

```bash
# Convert all pages
python pdf_to_doc.py input.pdf

# Specify output file
python pdf_to_doc.py input.pdf -o output.docx

# Convert specific pages (1-indexed)
python pdf_to_doc.py input.pdf -p 1,3,5

# Convert a page range
python pdf_to_doc.py input.pdf -p 1-5

# Mixed page ranges
python pdf_to_doc.py input.pdf -p 1-3,5,7-9

# Batch convert all PDFs in a folder
python pdf_to_doc.py /path/to/pdfs/ --batch

# Batch convert with specific pages and output directory
python pdf_to_doc.py /path/to/pdfs/ --batch -o /path/to/output/ -p 1-3
```

## Programmatic Usage

```python
from pdf_to_doc import convert_pdf_to_docx, batch_convert

# Convert a single PDF
convert_pdf_to_docx("input.pdf", "output.docx")

# Convert specific pages
convert_pdf_to_docx("input.pdf", "output.docx", pages="1-3,5")

# Batch convert a directory
batch_convert("/path/to/pdfs/", "/path/to/output/")
```

## Dependencies

- [pdf2docx](https://pypi.org/project/pdf2docx/) - Core PDF to DOCX conversion engine
- [PyPDF2](https://pypi.org/project/PyPDF2/) - PDF page count detection
- [python-docx](https://pypi.org/project/python-docx/) - Word document generation
