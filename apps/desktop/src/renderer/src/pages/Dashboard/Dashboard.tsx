const Dashboard = () => {
  return (
    <div className="space-y-8">
      {/* Welcome */}
      <section>
        <h2 className="text-3xl font-bold text-gray-900">
          Good Afternoon 👋
        </h2>

        <p className="mt-2 text-gray-500">
          Stay hydrated while you work.
        </p>
      </section>

      {/* Progress Card */}
      <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <h3 className="text-lg font-semibold">Today's Progress</h3>

        <div className="mt-6 text-center">
          <p className="text-5xl font-bold text-blue-600">
            0
            <span className="text-2xl text-gray-400"> / 2000 ml</span>
          </p>

          <div className="mt-6 h-4 overflow-hidden rounded-full bg-gray-200">
            <div
              className="h-full rounded-full bg-blue-500"
              style={{ width: "0%" }}
            />
          </div>
        </div>
      </section>

      {/* Reminder */}
      <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <h3 className="text-lg font-semibold">Next Reminder</h3>

        <div className="mt-4 flex items-center justify-between">
          <p className="text-gray-500">
            Your next hydration reminder will appear in
          </p>

          <span className="rounded-lg bg-blue-100 px-4 py-2 font-semibold text-blue-700">
            45 min
          </span>
        </div>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-3 gap-4">
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Water Today</p>

          <h3 className="mt-2 text-3xl font-bold text-blue-600">
            0 ml
          </h3>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Current Streak</p>

          <h3 className="mt-2 text-3xl font-bold">
            🔥 0
          </h3>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Sessions Today</p>

          <h3 className="mt-2 text-3xl font-bold">
            0
          </h3>
        </div>
      </section>

      {/* Reports */}
      <section className="flex justify-end">
        <button className="rounded-xl bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-700">
          View Reports
        </button>
      </section>
    </div>
  );
};

export default Dashboard;