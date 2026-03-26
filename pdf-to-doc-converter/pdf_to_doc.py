"""
PDF to DOCX Converter
=====================
Converts PDF files (all pages or specific pages) to Word (.docx) format.

Features:
- Convert all pages or select specific page ranges
- Preserves text formatting, tables, and images
- Supports batch conversion of multiple PDFs
- Command-line interface for easy usage

Dependencies:
    pip install pdf2docx PyPDF2 python-docx

Usage:
    python pdf_to_doc.py input.pdf                        # Convert all pages
    python pdf_to_doc.py input.pdf -o output.docx         # Specify output file
    python pdf_to_doc.py input.pdf -p 1,3,5               # Convert specific pages
    python pdf_to_doc.py input.pdf -p 1-5                 # Convert page range
    python pdf_to_doc.py input.pdf -p 1-3,5,7-9           # Mixed ranges
    python pdf_to_doc.py /path/to/folder/ --batch         # Batch convert all PDFs
"""

import argparse
import os
import sys
from pathlib import Path
from typing import Optional

from pdf2docx import Converter


def parse_page_ranges(page_str: str, total_pages: int) -> list[int]:
    """
    Parse a page range string into a list of 0-indexed page numbers.

    Supports formats like:
        "1,3,5"     -> pages 1, 3, 5
        "1-5"       -> pages 1 through 5
        "1-3,5,7-9" -> pages 1-3, 5, 7-9

    Args:
        page_str: Comma-separated page numbers or ranges (1-indexed).
        total_pages: Total number of pages in the PDF.

    Returns:
        Sorted list of unique 0-indexed page numbers.
    """
    pages = set()
    parts = page_str.split(",")

    for part in parts:
        part = part.strip()
        if "-" in part:
            start_str, end_str = part.split("-", 1)
            start = int(start_str.strip())
            end = int(end_str.strip())
            if start < 1 or end > total_pages or start > end:
                print(
                    f"Warning: Invalid range '{part}'. "
                    f"Valid pages are 1-{total_pages}. Skipping."
                )
                continue
            pages.update(range(start - 1, end))  # Convert to 0-indexed
        else:
            page_num = int(part)
            if page_num < 1 or page_num > total_pages:
                print(
                    f"Warning: Page {page_num} out of range "
                    f"(1-{total_pages}). Skipping."
                )
                continue
            pages.add(page_num - 1)  # Convert to 0-indexed

    return sorted(pages)


def get_pdf_page_count(pdf_path: str) -> int:
    """Get the total number of pages in a PDF file."""
    from PyPDF2 import PdfReader

    reader = PdfReader(pdf_path)
    return len(reader.pages)


def convert_pdf_to_docx(
    pdf_path: str,
    docx_path: Optional[str] = None,
    pages: Optional[str] = None,
) -> str:
    """
    Convert a PDF file to a Word (.docx) document.

    Args:
        pdf_path: Path to the input PDF file.
        docx_path: Path for the output DOCX file. If None, uses the same
                   name as the PDF with a .docx extension.
        pages: Optional page range string (e.g., "1-3,5,7").
               If None, all pages are converted.

    Returns:
        Path to the generated DOCX file.
    """
    pdf_path = os.path.abspath(pdf_path)

    if not os.path.isfile(pdf_path):
        raise FileNotFoundError(f"PDF file not found: {pdf_path}")

    if docx_path is None:
        docx_path = str(Path(pdf_path).with_suffix(".docx"))
    else:
        docx_path = os.path.abspath(docx_path)

    total_pages = get_pdf_page_count(pdf_path)
    print(f"PDF: {pdf_path}")
    print(f"Total pages: {total_pages}")

    # Determine which pages to convert
    page_indices: Optional[list[int]] = None
    if pages:
        page_indices = parse_page_ranges(pages, total_pages)
        if not page_indices:
            raise ValueError("No valid pages to convert after parsing range.")
        print(
            f"Converting pages: "
            f"{', '.join(str(p + 1) for p in page_indices)}"
        )
    else:
        print("Converting all pages.")

    # Perform conversion
    cv = Converter(pdf_path)
    try:
        if page_indices is not None:
            # pdf2docx uses 0-indexed start/end for convert(),
            # but for non-contiguous pages we convert page-by-page
            if _is_contiguous(page_indices):
                start = page_indices[0]
                end = page_indices[-1] + 1
                cv.convert(docx_path, start=start, end=end)
            else:
                cv.convert(docx_path, pages=page_indices)
        else:
            cv.convert(docx_path)
    finally:
        cv.close()

    print(f"Output saved to: {docx_path}")
    return docx_path


def _is_contiguous(pages: list[int]) -> bool:
    """Check if a sorted list of page numbers is contiguous."""
    if len(pages) <= 1:
        return True
    return pages[-1] - pages[0] == len(pages) - 1


def batch_convert(
    input_dir: str,
    output_dir: Optional[str] = None,
    pages: Optional[str] = None,
) -> list[str]:
    """
    Batch convert all PDF files in a directory to DOCX.

    Args:
        input_dir: Directory containing PDF files.
        output_dir: Directory for output DOCX files.
                    Defaults to the same directory as the input.
        pages: Optional page range string applied to every PDF.

    Returns:
        List of paths to generated DOCX files.
    """
    input_dir = os.path.abspath(input_dir)
    if not os.path.isdir(input_dir):
        raise NotADirectoryError(f"Directory not found: {input_dir}")

    if output_dir is None:
        output_dir = input_dir
    else:
        os.makedirs(output_dir, exist_ok=True)

    pdf_files = sorted(Path(input_dir).glob("*.pdf"))
    if not pdf_files:
        print(f"No PDF files found in {input_dir}")
        return []

    print(f"Found {len(pdf_files)} PDF file(s) in {input_dir}\n")

    results: list[str] = []
    for i, pdf_file in enumerate(pdf_files, 1):
        print(f"[{i}/{len(pdf_files)}] Processing: {pdf_file.name}")
        docx_name = pdf_file.stem + ".docx"
        docx_path = os.path.join(output_dir, docx_name)
        try:
            result = convert_pdf_to_docx(
                str(pdf_file), docx_path, pages=pages
            )
            results.append(result)
            print()
        except Exception as e:
            print(f"  Error converting {pdf_file.name}: {e}\n")

    print(f"Batch conversion complete. {len(results)}/{len(pdf_files)} succeeded.")
    return results


def main() -> None:
    """CLI entry point."""
    parser = argparse.ArgumentParser(
        description="Convert PDF pages to Word (.docx) documents.",
        formatter_class=argparse.RawDescriptionHelpFormatter,
        epilog="""
Examples:
  %(prog)s input.pdf                       Convert all pages
  %(prog)s input.pdf -o output.docx        Specify output file
  %(prog)s input.pdf -p 1,3,5              Convert specific pages
  %(prog)s input.pdf -p 1-5                Convert a page range
  %(prog)s input.pdf -p 1-3,5,7-9          Mixed page ranges
  %(prog)s /path/to/pdfs/ --batch          Batch convert all PDFs in folder
        """,
    )
    parser.add_argument(
        "input",
        help="Path to PDF file or directory (with --batch).",
    )
    parser.add_argument(
        "-o",
        "--output",
        default=None,
        help="Output DOCX file path (or directory for --batch).",
    )
    parser.add_argument(
        "-p",
        "--pages",
        default=None,
        help='Page numbers/ranges to convert, e.g. "1-3,5,7-9" (1-indexed).',
    )
    parser.add_argument(
        "--batch",
        action="store_true",
        help="Batch-convert all PDFs in the input directory.",
    )

    args = parser.parse_args()

    try:
        if args.batch:
            batch_convert(args.input, args.output, pages=args.pages)
        else:
            convert_pdf_to_docx(args.input, args.output, pages=args.pages)
    except (FileNotFoundError, NotADirectoryError, ValueError) as e:
        print(f"Error: {e}", file=sys.stderr)
        sys.exit(1)


if __name__ == "__main__":
    main()
