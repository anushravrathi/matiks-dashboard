#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

function parseCsv(csv) {
  const lines = csv.split(/\r?\n/).filter(Boolean);
  if (!lines.length) return [];
  const headers = lines[0].split(/,(?=(?:[^"]*"[^"]*")*[^"]*$)/).map(h => h.trim().replace(/^"|"$/g, ''));
  return lines.slice(1).map(line => {
    const values = line.split(/,(?=(?:[^"]*"[^"]*")*[^"]*$)/).map(v => v.trim().replace(/^"|"$/g, ''));
    return headers.reduce((obj, header, index) => {
      obj[header] = values[index] || '';
      return obj;
    }, {});
  });
}

function safeField(row, keys) {
  for (const key of keys) {
    if (Object.prototype.hasOwnProperty.call(row, key) && row[key] !== undefined && row[key] !== null && String(row[key]).trim() !== '') {
      return String(row[key]).trim();
    }
  }
  return '';
}

function normalizeRow(row) {
  return {
    rating: Number(safeField(row, ['rating', 'stars', 'score', 'Rating', 'Stars', 'Score'])) || '',
    review: safeField(row, ['review', 'text', 'comment', 'content', 'Review', 'Text', 'Comment', 'Content']),
    title: safeField(row, ['title', 'headline', 'subject', 'Title', 'Headline', 'Subject']),
    author: safeField(row, ['author', 'name', 'user', 'Author', 'Name', 'User']),
    date: safeField(row, ['date', 'timestamp', 'created_at', 'Date', 'Timestamp', 'Created At']),
    theme: safeField(row, ['theme', 'category', 'tag', 'Theme', 'Category', 'Tag']),
    raw: JSON.stringify(row),
  };
}

function toCsv(rows, headers) {
  const escape = value => {
    const text = value === undefined || value === null ? '' : String(value);
    return text.includes(',') || text.includes('"') || text.includes('\n')
      ? `"${text.replace(/"/g, '""')}"`
      : text;
  };
  return [headers.join(','), ...rows.map(row => headers.map(header => escape(row[header])).join(','))].join('\n');
}

function loadInput(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  if (filePath.endsWith('.json')) {
    const parsed = JSON.parse(content);
    if (Array.isArray(parsed)) return parsed;
    if (parsed.reviews && Array.isArray(parsed.reviews)) return parsed.reviews;
    if (parsed.data && Array.isArray(parsed.data)) return parsed.data;
    throw new Error('JSON file must be an array or an object with a reviews/data array.');
  }
  if (filePath.endsWith('.csv')) {
    return parseCsv(content);
  }
  throw new Error('Unsupported file type. Use .json or .csv');
}

function main() {
  const inputArg = process.argv[2] || 'data/reviews.json';
  const inputPath = path.resolve(inputArg);
  if (!fs.existsSync(inputPath)) {
    console.error(`\nERROR: Input file not found: ${inputPath}`);
    console.error('Place your exported review file at data/reviews.csv or data/reviews.json, or pass a path as the first argument.');
    process.exit(1);
  }

  let rows;
  try {
    rows = loadInput(inputPath);
  } catch (error) {
    console.error(`\nERROR: Could not parse input file: ${error.message}`);
    process.exit(1);
  }

  if (!rows.length) {
    console.error('No reviews found in the input file.');
    process.exit(1);
  }

  const normalized = rows.map(normalizeRow).map((row, index) => ({
    line: index + 1,
    rating: row.rating || '',
    author: row.author,
    date: row.date,
    title: row.title,
    review: row.review,
    theme: row.theme,
    raw: row.raw,
  }));

  normalized.sort((a, b) => {
    if (a.rating === b.rating) return 0;
    if (a.rating === '') return 1;
    if (b.rating === '') return -1;
    return a.rating - b.rating;
  });

  const outputDir = path.resolve('data');
  if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir, { recursive: true });

  const outputCsv = toCsv(normalized, ['line', 'rating', 'author', 'date', 'title', 'review', 'theme']);
  const outputPath = path.join(outputDir, 'reviews-sorted.csv');
  fs.writeFileSync(outputPath, outputCsv, 'utf8');

  const summary = normalized.reduce((acc, row) => {
    const rating = row.rating || 'unknown';
    acc.ratingCounts[rating] = (acc.ratingCounts[rating] || 0) + 1;
    if (row.theme) acc.themeCounts[row.theme] = (acc.themeCounts[row.theme] || 0) + 1;
    return acc;
  }, { ratingCounts: {}, themeCounts: {} });
  fs.writeFileSync(path.join(outputDir, 'reviews-summary.json'), JSON.stringify(summary, null, 2), 'utf8');

  console.log(`\nBuilt spreadsheet data successfully.`);
  console.log(`- Sorted sheet: ${outputPath}`);
  console.log(`- Summary file: ${path.join(outputDir, 'reviews-summary.json')}`);
  console.log('\nOpen reviews-sorted.csv in Excel or Google Sheets to inspect the rating-sorted reviews.');
}

main();
