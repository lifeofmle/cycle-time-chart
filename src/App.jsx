import React, { useState, useMemo, useRef } from 'react';
import { X, Upload, RotateCcw } from 'lucide-react';

const CycleTimeChart = () => {
  const [selectedMR, setSelectedMR] = useState(null);
  const [excludedIIDs, setExcludedIIDs] = useState(() => {
    const stored = localStorage.getItem('excludedMRs');
    return stored ? JSON.parse(stored) : [];
  });
  const [uploadedData, setUploadedData] = useState(() => {
    const stored = localStorage.getItem('uploadedMRData');
    return stored ? JSON.parse(stored) : null;
  });
  const fileInputRef = useRef(null);
  
  const defaultData = [
    {
        "title": "Prepare bigint indexes for merge_requests stage two",
        "author": {
            "username": "zhaochen_li",
            "name": "zli"
        },
        "iid": "204153",
        "total_time": {
            "days": 63,
            "hours": 19,
            "mins": 25,
            "seconds": 9
        },
        "created_at": "5 months ago",
        "end_event_timestamp": "3 months ago",
        "state": "merged"
    },
    {
        "title": "Backfill merge_requests_merge_data from merge_requests",
        "author": {
            "username": "zhaochen_li",
            "name": "zli"
        },
        "iid": "208777",
        "total_time": {
            "days": 63,
            "hours": 2,
            "mins": 54,
            "seconds": 44
        },
        "created_at": "4 months ago",
        "end_event_timestamp": "about 2 months ago",
        "state": "merged"
    },
    {
        "title": "Backfill data into merge_request_diff_files_99208b8fac",
        "author": {
            "username": "kerrizor",
            "name": "Kerri Miller"
        },
        "iid": "205280",
        "total_time": {
            "days": 51,
            "hours": 13,
            "mins": 48,
            "seconds": 45
        },
        "created_at": "5 months ago",
        "end_event_timestamp": "3 months ago",
        "state": "merged"
    },
    {
        "title": "Doc: add relavant alt text",
        "author": {
            "username": "ajeymuthiah",
            "name": "ajey muthiah"
        },
        "iid": "207862",
        "total_time": {
            "days": 33,
            "hours": 10,
            "mins": 37,
            "seconds": 50
        },
        "created_at": "4 months ago",
        "end_event_timestamp": "3 months ago",
        "state": "merged"
    },
    {
        "title": "Improve readability and remove excessive line breaks in draft merge requests documentation",
        "author": {
            "username": "Mithradevi_Kumar",
            "name": "Mithradevi K"
        },
        "iid": "207912",
        "total_time": {
            "days": 29,
            "hours": 22,
            "mins": 33,
            "seconds": 3
        },
        "created_at": "4 months ago",
        "end_event_timestamp": "3 months ago",
        "state": "merged"
    },
    {
        "title": "Handle dual writes for remaining merge_data attributes",
        "author": {
            "username": "dskim_gitlab",
            "name": "Sincheol (David) Kim"
        },
        "iid": "210454",
        "total_time": {
            "days": 29,
            "hours": 19,
            "mins": 8,
            "seconds": 41
        },
        "created_at": "3 months ago",
        "end_event_timestamp": "2 months ago",
        "state": "merged"
    },
    {
        "title": "Prepare foreign keys for bigint conversion on merge_requests Stage Two",
        "author": {
            "username": "zhaochen_li",
            "name": "zli"
        },
        "iid": "212201",
        "total_time": {
            "days": 29,
            "hours": 18,
            "mins": 13,
            "seconds": 20
        },
        "created_at": "3 months ago",
        "end_event_timestamp": "about 2 months ago",
        "state": "merged"
    },
    {
        "title": "Support diff versions when downloading merge request diff or patch files",
        "author": {
            "username": "engwan",
            "name": "Heinrich Lee Yu"
        },
        "iid": "211410",
        "total_time": {
            "days": 29,
            "hours": 2,
            "mins": 22,
            "seconds": 39
        },
        "created_at": "3 months ago",
        "end_event_timestamp": "2 months ago",
        "state": "merged"
    },
    {
        "title": "Add feature flag for async pipeline creation in NewMergeRequestWorker",
        "author": {
            "username": "marc_shaw",
            "name": "Marc Shaw"
        },
        "iid": "217381",
        "total_time": {
            "days": 28,
            "hours": 2,
            "mins": 15,
            "seconds": 10
        },
        "created_at": "about 1 month ago",
        "end_event_timestamp": "13 days ago",
        "state": "merged"
    },
    {
        "title": "Decouple diff file browser from merge requests",
        "author": {
            "username": "slashmanov",
            "name": "Stanislav Lashmanov"
        },
        "iid": "215959",
        "total_time": {
            "days": 27,
            "hours": 20,
            "mins": 30,
            "seconds": 50
        },
        "created_at": "about 2 months ago",
        "end_event_timestamp": "21 days ago",
        "state": "merged"
    },
    {
        "title": "Add missing feature categories to code review fixture specs",
        "author": {
            "username": "gerardo-navarro",
            "name": "Gerardo Navarro"
        },
        "iid": "217501",
        "total_time": {
            "days": 27,
            "hours": 16,
            "mins": 13,
            "seconds": 23
        },
        "created_at": "about 1 month ago",
        "end_event_timestamp": "6 days ago",
        "state": "merged"
    },
    {
        "title": "Fix merge immediately allowing outdated branches with semi-linear history",
        "author": {
            "username": "marc_shaw",
            "name": "Marc Shaw"
        },
        "iid": "213463",
        "total_time": {
            "days": 26,
            "hours": 13,
            "mins": 18,
            "seconds": 5
        },
        "created_at": "2 months ago",
        "end_event_timestamp": "about 2 months ago",
        "state": "merged"
    },
    {
        "title": "Tidy up auto merge quick action copy",
        "author": {
            "username": "marc_shaw",
            "name": "Marc Shaw"
        },
        "iid": "215014",
        "total_time": {
            "days": 26,
            "mins": 50
        },
        "created_at": "2 months ago",
        "end_event_timestamp": "about 1 month ago",
        "state": "merged"
    },
    {
        "title": "Limit count of merge requests on the list view",
        "author": {
            "username": "iamphill",
            "name": "Phil Hughes"
        },
        "iid": "216850",
        "total_time": {
            "days": 23,
            "hours": 2,
            "mins": 24,
            "seconds": 3
        },
        "created_at": "about 2 months ago",
        "end_event_timestamp": "24 days ago",
        "state": "merged"
    },
    {
        "title": "Added search timeout empty state to merge request list",
        "author": {
            "username": "iamphill",
            "name": "Phil Hughes"
        },
        "iid": "209265",
        "total_time": {
            "days": 23,
            "mins": 51,
            "seconds": 9
        },
        "created_at": "4 months ago",
        "end_event_timestamp": "3 months ago",
        "state": "merged"
    },
    {
        "title": "Added target branch link to group merge request list",
        "author": {
            "username": "iamphill",
            "name": "Phil Hughes"
        },
        "iid": "210466",
        "total_time": {
            "days": 23,
            "mins": 50,
            "seconds": 25
        },
        "created_at": "3 months ago",
        "end_event_timestamp": "2 months ago",
        "state": "merged"
    },
    {
        "title": "Fix merge_immediately for semi linear with merge train",
        "author": {
            "username": "marc_shaw",
            "name": "Marc Shaw"
        },
        "iid": "216871",
        "total_time": {
            "days": 22,
            "hours": 16,
            "mins": 55,
            "seconds": 19
        },
        "created_at": "about 2 months ago",
        "end_event_timestamp": "24 days ago",
        "state": "merged"
    },
    {
        "title": "Add logging for approval deletions on merged/locked MRs",
        "author": {
            "username": "marc_shaw",
            "name": "Marc Shaw"
        },
        "iid": "217440",
        "total_time": {
            "days": 22,
            "hours": 16,
            "mins": 36,
            "seconds": 56
        },
        "created_at": "about 1 month ago",
        "end_event_timestamp": "17 days ago",
        "state": "merged"
    },
    {
        "title": "Swap bigint columns on merge_requests stage two",
        "author": {
            "username": "zhaochen_li",
            "name": "zli"
        },
        "iid": "216433",
        "total_time": {
            "days": 22,
            "hours": 4,
            "mins": 28,
            "seconds": 27
        },
        "created_at": "about 2 months ago",
        "end_event_timestamp": "27 days ago",
        "state": "merged"
    },
    {
        "title": "Track when mark_as_merged fails in PostMergeService",
        "author": {
            "username": "marc_shaw",
            "name": "Marc Shaw"
        },
        "iid": "211355",
        "total_time": {
            "days": 21,
            "hours": 6,
            "mins": 5,
            "seconds": 9
        },
        "created_at": "3 months ago",
        "end_event_timestamp": "2 months ago",
        "state": "merged"
    },
    {
        "title": "Drop approvers and approver_groups table",
        "author": {
            "username": "zhaochen_li",
            "name": "zli"
        },
        "iid": "211525",
        "total_time": {
            "days": 21,
            "hours": 3,
            "mins": 12,
            "seconds": 51
        },
        "created_at": "3 months ago",
        "end_event_timestamp": "2 months ago",
        "state": "merged"
    },
    {
        "title": "Schedule backfill of `commit_user_mentions.namespace_id`",
        "author": {
            "username": "egrieff",
            "name": "Eugenia Grieff"
        },
        "iid": "210527",
        "total_time": {
            "days": 21,
            "mins": 23,
            "seconds": 32
        },
        "created_at": "3 months ago",
        "end_event_timestamp": "2 months ago",
        "state": "merged"
    },
    {
        "title": "Fix diffs file browser in new UI",
        "author": {
            "username": "slashmanov",
            "name": "Stanislav Lashmanov"
        },
        "iid": "208941",
        "total_time": {
            "days": 20,
            "hours": 23,
            "mins": 10,
            "seconds": 8
        },
        "created_at": "4 months ago",
        "end_event_timestamp": "3 months ago",
        "state": "merged"
    },
    {
        "title": "Schedule backfill of `suggestions.namespace_id`",
        "author": {
            "username": "egrieff",
            "name": "Eugenia Grieff"
        },
        "iid": "209953",
        "total_time": {
            "days": 20,
            "hours": 23,
            "mins": 3,
            "seconds": 47
        },
        "created_at": "3 months ago",
        "end_event_timestamp": "2 months ago",
        "state": "merged"
    },
    {
        "title": "Fix stuck loading MR widget when on temporarily disapproval",
        "author": {
            "username": "Saahmed",
            "name": "Safwan Ahmed"
        },
        "iid": "216868",
        "total_time": {
            "days": 20,
            "hours": 19,
            "seconds": 38
        },
        "created_at": "about 2 months ago",
        "end_event_timestamp": "26 days ago",
        "state": "merged"
    },
    {
        "title": "Backport of 'Wrap merge_data & merge_request into single transaction'",
        "author": {
            "username": "zhaochen_li",
            "name": "zli"
        },
        "iid": "217094",
        "total_time": {
            "days": 18,
            "hours": 2,
            "mins": 15,
            "seconds": 5
        },
        "created_at": "about 2 months ago",
        "end_event_timestamp": "27 days ago",
        "state": "merged"
    },
    {
        "title": "Add auto merge process trigger on merge status change to can_be_merged",
        "author": {
            "username": "marc_shaw",
            "name": "Marc Shaw"
        },
        "iid": "217382",
        "total_time": {
            "days": 16,
            "hours": 21,
            "mins": 4,
            "seconds": 39
        },
        "created_at": "about 1 month ago",
        "end_event_timestamp": "24 days ago",
        "state": "merged"
    },
    {
        "title": "Add test for rebaseCheck computed property when merge trains enabled",
        "author": {
            "username": "marc_shaw",
            "name": "Marc Shaw"
        },
        "iid": "218376",
        "total_time": {
            "days": 16,
            "hours": 9,
            "mins": 14,
            "seconds": 25
        },
        "created_at": "21 days ago",
        "end_event_timestamp": "5 days ago",
        "state": "merged"
    },
    {
        "title": "Optimize approval checks to skip closed MR's and open without approvals",
        "author": {
            "username": "marc_shaw",
            "name": "Marc Shaw"
        },
        "iid": "218706",
        "total_time": {
            "days": 16,
            "hours": 5,
            "mins": 44,
            "seconds": 52
        },
        "created_at": "19 days ago",
        "end_event_timestamp": "3 days ago",
        "state": "merged"
    },
    {
        "title": "Render placeholder for added and removed empty files in Rapid Diffs",
        "author": {
            "username": "slashmanov",
            "name": "Stanislav Lashmanov"
        },
        "iid": "214618",
        "total_time": {
            "days": 16,
            "hours": 1,
            "mins": 36,
            "seconds": 37
        },
        "created_at": "2 months ago",
        "end_event_timestamp": "about 2 months ago",
        "state": "merged"
    },
    {
        "title": "Removes `mr_review_batch_submit` feature flag",
        "author": {
            "username": "iamphill",
            "name": "Phil Hughes"
        },
        "iid": "215058",
        "total_time": {
            "days": 15,
            "hours": 19,
            "mins": 45,
            "seconds": 18
        },
        "created_at": "2 months ago",
        "end_event_timestamp": "about 1 month ago",
        "state": "merged"
    },
    {
        "title": "Added approval rule text to reviewer dropdown user items",
        "author": {
            "username": "iamphill",
            "name": "Phil Hughes"
        },
        "iid": "214519",
        "total_time": {
            "days": 14,
            "hours": 11,
            "mins": 13,
            "seconds": 34
        },
        "created_at": "2 months ago",
        "end_event_timestamp": "about 2 months ago",
        "state": "merged"
    },
    {
        "title": "Correct closed widget tooltip display format",
        "author": {
            "username": "thomasrandolph",
            "name": "Thomas Randolph"
        },
        "iid": "212475",
        "total_time": {
            "days": 14,
            "hours": 1,
            "mins": 32,
            "seconds": 27
        },
        "created_at": "3 months ago",
        "end_event_timestamp": "2 months ago",
        "state": "merged"
    },
    {
        "title": "Add in-depth duration measuring for code owner approval methods",
        "author": {
            "username": "marc_shaw",
            "name": "Marc Shaw"
        },
        "iid": "217420",
        "total_time": {
            "days": 13,
            "hours": 14,
            "mins": 35,
            "seconds": 37
        },
        "created_at": "about 1 month ago",
        "end_event_timestamp": "27 days ago",
        "state": "merged"
    },
    {
        "title": "Add support for timeline in Rapid Diffs commit diffs",
        "author": {
            "username": "thomasrandolph",
            "name": "Thomas Randolph"
        },
        "iid": "215446",
        "total_time": {
            "days": 13,
            "hours": 7,
            "mins": 5,
            "seconds": 15
        },
        "created_at": "about 2 months ago",
        "end_event_timestamp": "about 2 months ago",
        "state": "merged"
    },
    {
        "title": "Remove deprecated Approver and ApproverGroup models",
        "author": {
            "username": "zhaochen_li",
            "name": "zli"
        },
        "iid": "210248",
        "total_time": {
            "days": 11,
            "hours": 20,
            "mins": 34,
            "seconds": 50
        },
        "created_at": "3 months ago",
        "end_event_timestamp": "3 months ago",
        "state": "merged"
    },
    {
        "title": "Add blocking_merge_request_iid parameter to merge request blocks API",
        "author": {
            "username": "phikai",
            "name": "Kai Armstrong"
        },
        "iid": "218857",
        "total_time": {
            "days": 11,
            "hours": 20,
            "mins": 24,
            "seconds": 3
        },
        "created_at": "19 days ago",
        "end_event_timestamp": "7 days ago",
        "state": "merged"
    },
    {
        "title": "Submit review with approve quick action",
        "author": {
            "username": "iamphill",
            "name": "Phil Hughes"
        },
        "iid": "210888",
        "total_time": {
            "days": 11,
            "hours": 20,
            "mins": 2,
            "seconds": 27
        },
        "created_at": "3 months ago",
        "end_event_timestamp": "3 months ago",
        "state": "merged"
    },
    {
        "title": "Refactor tests following MR !212811 review suggestions",
        "author": {
            "username": "marc_shaw",
            "name": "Marc Shaw"
        },
        "iid": "215354",
        "total_time": {
            "days": 10,
            "hours": 4,
            "mins": 8,
            "seconds": 24
        },
        "created_at": "about 2 months ago",
        "end_event_timestamp": "about 2 months ago",
        "state": "merged"
    },
    {
        "title": "Refactor sidebar state location",
        "author": {
            "username": "slashmanov",
            "name": "Stanislav Lashmanov"
        },
        "iid": "215480",
        "total_time": {
            "days": 10,
            "hours": 2,
            "mins": 28,
            "seconds": 59
        },
        "created_at": "about 2 months ago",
        "end_event_timestamp": "about 2 months ago",
        "state": "merged"
    },
    {
        "title": "Add timing logging to MergeRequests::RefreshService methods",
        "author": {
            "username": "marc_shaw",
            "name": "Marc Shaw"
        },
        "iid": "217147",
        "total_time": {
            "days": 10,
            "mins": 49,
            "seconds": 22
        },
        "created_at": "about 1 month ago",
        "end_event_timestamp": "about 1 month ago",
        "state": "merged"
    },
    {
        "title": "Update submit review quick action metrics",
        "author": {
            "username": "iamphill",
            "name": "Phil Hughes"
        },
        "iid": "215374",
        "total_time": {
            "days": 9,
            "hours": 23,
            "mins": 33,
            "seconds": 33
        },
        "created_at": "about 2 months ago",
        "end_event_timestamp": "about 2 months ago",
        "state": "merged"
    },
    {
        "title": "Stop returning mr head diffs as regular diffs",
        "author": {
            "username": "Saahmed",
            "name": "Safwan Ahmed"
        },
        "iid": "214072",
        "total_time": {
            "days": 9,
            "hours": 21,
            "mins": 57,
            "seconds": 58
        },
        "created_at": "2 months ago",
        "end_event_timestamp": "about 2 months ago",
        "state": "merged"
    },
    {
        "title": "Make merge request commits go through Gitaly",
        "author": {
            "username": "garyh",
            "name": "Gary Holtz"
        },
        "iid": "215437",
        "total_time": {
            "days": 9,
            "hours": 21,
            "mins": 49,
            "seconds": 43
        },
        "created_at": "about 2 months ago",
        "end_event_timestamp": "about 2 months ago",
        "state": "merged"
    },
    {
        "title": "Update sub_batch_size to 2500 for BackfillMergeRequestFileDiffsPartitionedTable",
        "author": {
            "username": "mattkasa",
            "name": "Matt Kasa"
        },
        "iid": "215846",
        "total_time": {
            "days": 9,
            "hours": 17,
            "mins": 5,
            "seconds": 6
        },
        "created_at": "about 2 months ago",
        "end_event_timestamp": "about 1 month ago",
        "state": "merged"
    },
    {
        "title": "Add guard to keep commits count from having a NoMethodError",
        "author": {
            "username": "garyh",
            "name": "Gary Holtz"
        },
        "iid": "210440",
        "total_time": {
            "days": 9,
            "hours": 16,
            "mins": 5,
            "seconds": 1
        },
        "created_at": "3 months ago",
        "end_event_timestamp": "3 months ago",
        "state": "merged"
    },
    {
        "title": "Add Show full file action to Rapid Diffs",
        "author": {
            "username": "slashmanov",
            "name": "Stanislav Lashmanov"
        },
        "iid": "215397",
        "total_time": {
            "days": 9,
            "hours": 13,
            "mins": 32,
            "seconds": 20
        },
        "created_at": "about 2 months ago",
        "end_event_timestamp": "about 1 month ago",
        "state": "merged"
    },
    {
        "title": "Backfill sharding key on `note_metadata` table",
        "author": {
            "username": "egrieff",
            "name": "Eugenia Grieff"
        },
        "iid": "214084",
        "total_time": {
            "days": 9,
            "hours": 11,
            "mins": 29,
            "seconds": 57
        },
        "created_at": "2 months ago",
        "end_event_timestamp": "about 2 months ago",
        "state": "merged"
    },
    {
        "title": "Add page size selector to MR list page",
        "author": {
            "username": "therealrinku",
            "name": "Rinku C"
        },
        "iid": "213146",
        "total_time": {
            "days": 9,
            "hours": 3,
            "mins": 49,
            "seconds": 45
        },
        "created_at": "3 months ago",
        "end_event_timestamp": "2 months ago",
        "state": "merged"
    },
    {
        "title": "Add /run_pipeline quick action for merge requests",
        "author": {
            "username": "fabiopitino",
            "name": "Fabio Pitino"
        },
        "iid": "212811",
        "total_time": {
            "days": 9,
            "mins": 17,
            "seconds": 48
        },
        "created_at": "3 months ago",
        "end_event_timestamp": "about 2 months ago",
        "state": "merged"
    }
];

  const data = uploadedData || defaultData;

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const json = JSON.parse(e.target.result);
        setUploadedData(json);
        localStorage.setItem('uploadedMRData', JSON.stringify(json));
        setSelectedMR(null);
      } catch (error) {
        alert('Error parsing JSON file. Please ensure it\'s valid JSON.');
      }
    };
    reader.readAsText(file);
  };

  const handleExclude = (iid) => {
    const newExcluded = [...excludedIIDs, iid];
    setExcludedIIDs(newExcluded);
    localStorage.setItem('excludedMRs', JSON.stringify(newExcluded));
    setSelectedMR(null);
  };

  const handleClearExclusions = () => {
    setExcludedIIDs([]);
    localStorage.removeItem('excludedMRs');
  };

  // Process data
  const processedData = useMemo(() => {
    return data
      .filter(item => !excludedIIDs.includes(item.iid))
      .map(item => {
      const totalDays = item.total_time.days + 
                        (item.total_time.hours || 0) / 24 + 
                        (item.total_time.mins || 0) / (24 * 60);
      
      // Parse relative dates to approximate completion date
      const parseRelativeDate = (str) => {
        const now = new Date('2026-02-02');
        if (str.includes('days ago')) {
          const days = parseInt(str);
          return new Date(now - days * 24 * 60 * 60 * 1000);
        } else if (str.includes('about 1 month ago')) {
          return new Date(now - 30 * 24 * 60 * 60 * 1000);
        } else if (str.includes('about 2 months ago')) {
          return new Date(now - 60 * 24 * 60 * 60 * 1000);
        } else if (str.includes('2 months ago')) {
          return new Date(now - 60 * 24 * 60 * 60 * 1000);
        } else if (str.includes('3 months ago')) {
          return new Date(now - 90 * 24 * 60 * 60 * 1000);
        } else if (str.includes('4 months ago')) {
          return new Date(now - 120 * 24 * 60 * 60 * 1000);
        } else if (str.includes('5 months ago')) {
          return new Date(now - 150 * 24 * 60 * 60 * 1000);
        }
        return now;
      };
      
      const completionDate = parseRelativeDate(item.end_event_timestamp);
      const createdDate = new Date(completionDate - totalDays * 24 * 60 * 60 * 1000);
      
      return {
        ...item,
        cycleTimeDays: totalDays,
        completionDate: completionDate,
        createdDate: createdDate
      };
    }).sort((a, b) => a.completionDate - b.completionDate);
  }, [data, excludedIIDs]);

  // Chart dimensions
  const width = 1100;
  const height = 500;
  const padding = { top: 40, right: 40, bottom: 60, left: 60 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;

  // Scales
  const minDate = new Date(Math.min(...processedData.map(d => d.completionDate)));
  const maxDate = new Date(Math.max(...processedData.map(d => d.completionDate)));
  const maxCycleTime = Math.max(...processedData.map(d => d.cycleTimeDays));
  
  const xScale = (date) => {
    const range = maxDate - minDate;
    return padding.left + ((date - minDate) / range) * chartWidth;
  };
  
  const yScale = (days) => {
    return height - padding.bottom - (days / maxCycleTime) * chartHeight;
  };

  // Bubble size scale
  const sizeScale = (days) => {
    if (days < 14) return 8;
    if (days < 28) return 12;
    return 16;
  };

  // Y-axis labels (in weeks)
  const yAxisLabels = [0, 2, 4, 6, 8];
  
  // Format date for display
  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  // Format date for details view (absolute format)
  const formatAbsoluteDate = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    return `${year}-${month}-${day} ${hours}:${minutes}`;
  };

  // Calculate summary stats
  const stats = useMemo(() => {
    if (processedData.length === 0) {
      return { avg: 0, fastest: 0, slowest: 0 };
    }
    return {
      avg: processedData.reduce((sum, d) => sum + d.cycleTimeDays, 0) / processedData.length,
      fastest: Math.min(...processedData.map(d => d.cycleTimeDays)),
      slowest: Math.max(...processedData.map(d => d.cycleTimeDays))
    };
  }, [processedData]);

  return (
    <div className="w-full h-screen bg-gray-950 text-gray-100 p-8 overflow-auto">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-2xl font-bold mb-2">Merge Request Cycle Time</h1>
            <p className="text-gray-400">{processedData.length} merged MRs {excludedIIDs.length > 0 && `(${excludedIIDs.length} excluded)`}</p>
          </div>
          <div className="flex gap-3">
            {excludedIIDs.length > 0 && (
              <button
                onClick={handleClearExclusions}
                className="flex items-center gap-2 px-4 py-2 bg-orange-600 hover:bg-orange-700 rounded-lg text-sm font-medium transition-colors"
              >
                <RotateCcw size={16} />
                Clear Exclusions
              </button>
            )}
            <button
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-sm font-medium transition-colors"
            >
              <Upload size={16} />
              Upload JSON
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json"
              onChange={handleFileUpload}
              className="hidden"
            />
          </div>
        </div>

        {/* Summary stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-gray-900 rounded-lg p-4">
            <div className="text-gray-400 text-sm mb-1">Avg Cycle Time</div>
            <div className="text-2xl font-bold text-gray-100">
              {stats.avg.toFixed(1)}d
            </div>
          </div>
          <div className="bg-gray-900 rounded-lg p-4">
            <div className="text-gray-400 text-sm mb-1">Fastest</div>
            <div className="text-2xl font-bold text-green-400">
              {stats.fastest.toFixed(1)}d
            </div>
          </div>
          <div className="bg-gray-900 rounded-lg p-4">
            <div className="text-gray-400 text-sm mb-1">Slowest</div>
            <div className="text-2xl font-bold text-red-400">
              {stats.slowest.toFixed(1)}d
            </div>
          </div>
        </div>

         {/* Legend */}
        <div className="flex items-center gap-6 mb-6 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-blue-500"></div>
            <span className="text-gray-300">Fast (&lt;14d)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-purple-500"></div>
            <span className="text-gray-300">Medium (14-28d)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-pink-500"></div>
            <span className="text-gray-300">Slow (&gt;28d)</span>
          </div>
        </div>
        
        <div className="bg-gray-900 rounded-lg p-6 mb-6">
          <svg width={width} height={height} className="overflow-visible">
            {/* Grid lines */}
            {yAxisLabels.map(weeks => (
              <g key={weeks}>
                <line
                  x1={padding.left}
                  y1={yScale(weeks * 7)}
                  x2={width - padding.right}
                  y2={yScale(weeks * 7)}
                  stroke="#374151"
                  strokeWidth="1"
                  opacity="0.3"
                />
                <text
                  x={padding.left - 10}
                  y={yScale(weeks * 7) + 4}
                  fill="#9CA3AF"
                  fontSize="12"
                  textAnchor="end"
                >
                  {weeks}w
                </text>
              </g>
            ))}
            
            {/* X-axis */}
            <line
              x1={padding.left}
              y1={height - padding.bottom}
              x2={width - padding.right}
              y2={height - padding.bottom}
              stroke="#4B5563"
              strokeWidth="2"
            />
            
            {/* Y-axis */}
            <line
              x1={padding.left}
              y1={padding.top}
              x2={padding.left}
              y2={height - padding.bottom}
              stroke="#4B5563"
              strokeWidth="2"
            />
            
            {/* Bubbles */}
            {processedData.map((item, idx) => {
              const cx = xScale(item.completionDate);
              const cy = yScale(item.cycleTimeDays);
              const r = sizeScale(item.cycleTimeDays);
              const isSelected = selectedMR?.iid === item.iid;
              
              return (
                <g key={item.iid}>
                  <circle
                    cx={cx}
                    cy={cy}
                    r={r}
                    fill={isSelected ? "#3B82F6" : item.cycleTimeDays > 28 ? "#EC4899" : item.cycleTimeDays >= 14 ? "#8B5CF6" : "#3B82F6"}
                    opacity={isSelected ? 1 : 0.7}
                    stroke={isSelected ? "#60A5FA" : "none"}
                    strokeWidth={isSelected ? 3 : 0}
                    className="cursor-pointer transition-all hover:opacity-100"
                    onClick={() => setSelectedMR(isSelected ? null : item)}
                  />
                </g>
              );
            })}
            
            {/* Axis labels */}
            <text
              x={width / 2}
              y={height - 10}
              fill="#9CA3AF"
              fontSize="14"
              textAnchor="middle"
              fontWeight="500"
            >
              Completion Date
            </text>
            
            <text
              x={20}
              y={height / 2}
              fill="#9CA3AF"
              fontSize="14"
              textAnchor="middle"
              transform={`rotate(-90, 20, ${height / 2})`}
              fontWeight="500"
            >
              Cycle Time
            </text>
          </svg>
        </div>

        {/* Selected MR details */}
        {selectedMR && (
          <div className="bg-gray-900 rounded-lg p-6 border-2 border-blue-500 mb-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-lg font-semibold text-blue-400 mb-1">
                  MR !{selectedMR.iid}
                </h3>
                <p className="text-gray-200 mb-2">{selectedMR.title}</p>
              </div>
              <button 
                onClick={() => setSelectedMR(null)}
                className="text-gray-400 hover:text-gray-200"
              >
                <X size={20} />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm mb-4">
              <div>
                <span className="text-gray-400">Author:</span>
                <span className="ml-2 text-gray-200">{selectedMR.author.name}</span>
              </div>
              <div>
                <span className="text-gray-400">Cycle Time:</span>
                <span className="ml-2 text-gray-200">
                  {selectedMR.total_time.days}d {selectedMR.total_time.hours || 0}h
                </span>
              </div>
              <div>
                <span className="text-gray-400">Created:</span>
                <span className="ml-2 text-gray-200">{formatAbsoluteDate(selectedMR.createdDate)}</span>
              </div>
              <div>
                <span className="text-gray-400">Merged:</span>
                <span className="ml-2 text-gray-200">{formatAbsoluteDate(selectedMR.completionDate)}</span>
              </div>
            </div>
            <button
              onClick={() => handleExclude(selectedMR.iid)}
              className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg text-sm font-medium transition-colors"
            >
              Exclude from Analysis
            </button>
          </div>
        )}

      </div>
    </div>
  );
};

export default CycleTimeChart;