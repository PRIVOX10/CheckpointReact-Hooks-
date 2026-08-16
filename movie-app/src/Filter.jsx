function Filter({ titleFilter, setTitleFilter, rateFilter, setRateFilter }) {
  return (
    <div className="flex gap-4 justify-center mb-6">
      <input
        type="text"
        placeholder="Filter by title"
        value={titleFilter}
        onChange={(e) => setTitleFilter(e.target.value)}
        className="border rounded px-2 py-1"
      />
      <input
        type="number"
        placeholder="Min rating"
        value={rateFilter}
        onChange={(e) => setRateFilter(e.target.value)}
        className="border rounded px-2 py-1"
      />
    </div>
  );
}

export default Filter;
