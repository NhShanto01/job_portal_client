// the steps of one application, built from its status and history
export const timeline = (application) => {
    const when = {};
    for (const entry of application.history || []) when[entry.status] = entry.at;
    // older applications have no history, but their id records when they were made
    const applied = when.Applied || new Date(parseInt(application._id.slice(0, 8), 16) * 1000).toISOString();
    const { status } = application;
    const decided = status === 'Hired' || status === 'Rejected';
    const interviewed = status === 'Set Interview' || (decided && !!when['Set Interview']);

    return [
        { label: 'Applied', done: true, at: applied },
        { label: 'Under review', done: !!status, at: when['Under Review'] },
        { label: 'Interview', done: interviewed, at: interviewed ? when['Set Interview'] : undefined },
        { label: decided ? status : 'Decision', done: decided, failed: status === 'Rejected', at: decided ? when[status] : undefined },
    ];
};
