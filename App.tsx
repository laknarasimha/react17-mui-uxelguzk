// App.js
import React, { useState, useRef } from 'react';
import {
  AppBar,
  Tabs,
  Tab,
  Box,
  Button,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  List,
  ListItem,
  ListItemText,
  Avatar,
  Typography,
  Paper,
  IconButton,
  Fab,
  Card,
  CardContent,
  CardActions,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

function generateStudentId() {
  const prefix = 'ADJ';
  const num = Math.floor(100 + Math.random() * 900);
  return `${prefix}${num}`;
}

function getPercentage(score, max) {
  if (!max || max === 0) return 0;
  return ((Number(score) / Number(max)) * 100).toFixed(2);
}

function getGrade(percent) {
  const p = Number(percent);
  if (p >= 70) return 'First class';
  if (p >= 50) return 'Pass';
  return 'Fail';
}

export default function App() {
  const [tab, setTab] = useState('subjects');
  const [subjects, setSubjects] = useState([
    'Subject 1',
    'Subject 2',
    'Subject 3',
  ]);
  const [students, setStudents] = useState([]);
  const [showAddSubject, setShowAddSubject] = useState(false);
  const [showAddStudent, setShowAddStudent] = useState(false);
  const [newSubject, setNewSubject] = useState('');
  const fileInputRef = useRef(null);

  const [newStudent, setNewStudent] = useState({
    id: '',
    firstName: '',
    lastName: '',
    dob: '',
    photo: '',
    scores: [],
  });

  const [showStudentDetails, setShowStudentDetails] = useState(false);
  const [selectedStudentIndex, setSelectedStudentIndex] = useState(null);
  const [detailStudent, setDetailStudent] = useState(null);
  const [detailsTab, setDetailsTab] = useState('details');

  const [showAddScoreModal, setShowAddScoreModal] = useState(false);
  const [newScore, setNewScore] = useState({
    subject: '',
    score: '',
    maxScore: '',
  });

  const addSubject = () => {
    if (!newSubject.trim()) return;
    setSubjects((s) => [...s, newSubject.trim()]);
    setNewSubject('');
    setShowAddSubject(false);
  };

  const openAddStudent = () => {
    setNewStudent({
      id: generateStudentId(),
      firstName: '',
      lastName: '',
      dob: '',
      photo: '',
      scores: [],
    });
    setShowAddStudent(true);
  };

  const handleStudentChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'photo' && files && files[0]) {
      setNewStudent((prev) => ({
        ...prev,
        photo: URL.createObjectURL(files[0]),
      }));
    } else {
      setNewStudent((prev) => ({ ...prev, [name]: value }));
    }
  };

  const addStudent = () => {
    if (!newStudent.firstName.trim() || !newStudent.lastName.trim()) {
      alert('Please enter first and last name');
      return;
    }
    setStudents((s) => [...s, { ...newStudent }]);
    setNewStudent({
      id: '',
      firstName: '',
      lastName: '',
      dob: '',
      photo: '',
      scores: [],
    });
    if (fileInputRef.current) fileInputRef.current.value = '';
    setShowAddStudent(false);
  };

  const cancelAddStudent = () => {
    setNewStudent({
      id: '',
      firstName: '',
      lastName: '',
      dob: '',
      photo: '',
      scores: [],
    });
    if (fileInputRef.current) fileInputRef.current.value = '';
    setShowAddStudent(false);
  };

  const openStudentDetails = (index) => {
    setSelectedStudentIndex(index);
    setDetailStudent(JSON.parse(JSON.stringify(students[index])));
    setDetailsTab('details');
    setShowStudentDetails(true);
  };

  const closeStudentDetails = () => {
    setShowStudentDetails(false);
    setSelectedStudentIndex(null);
    setDetailStudent(null);
    setShowAddScoreModal(false);
    setNewScore({ subject: '', score: '', maxScore: '' });
  };

  const saveDetailStudent = () => {
    if (selectedStudentIndex == null) return;
    setStudents((prev) =>
      prev.map((st, i) =>
        i === selectedStudentIndex ? { ...detailStudent } : st
      )
    );
    closeStudentDetails();
  };

  const addScoreToStudent = () => {
    if (
      !newScore.subject.trim() ||
      newScore.score === '' ||
      newScore.maxScore === ''
    ) {
      alert('Enter subject, score and max score');
      return;
    }
    const scoreObj = {
      subject: newScore.subject.trim(),
      score: Number(newScore.score),
      maxScore: Number(newScore.maxScore),
    };

    setDetailStudent((prev) => ({
      ...prev,
      scores: [...(prev.scores || []), scoreObj],
    }));

    setStudents((prev) =>
      prev.map((st, i) =>
        i === selectedStudentIndex
          ? { ...st, scores: [...(st.scores || []), scoreObj] }
          : st
      )
    );

    setShowAddScoreModal(false);
    setNewScore({ subject: '', score: '', maxScore: '' });
  };

  return (
    <Box sx={{ p: 2, maxWidth: 420, mx: 'auto' }}>
      {/* Tabs */}
      <AppBar position="static" color="default">
        <Tabs value={tab} onChange={(e, v) => setTab(v)} variant="fullWidth">
          <Tab label="Subjects" value="subjects" />
          <Tab label="Students" value="students" />
        </Tabs>
      </AppBar>

      {tab === 'subjects' && (
        <Box sx={{ mt: 2 }}>
          <TextField
            fullWidth
            size="small"
            placeholder="Search"
            sx={{ mb: 2 }}
          />
          <List>
            {subjects.map((s, i) => (
              <ListItem key={i}>
                <ListItemText primary={s} />
              </ListItem>
            ))}
          </List>
          <Fab
            color="primary"
            sx={{ position: 'fixed', bottom: 20, right: 20 }}
            onClick={() => setShowAddSubject(true)}
          >
            <AddIcon />
          </Fab>
        </Box>
      )}

      {tab === 'students' && (
        <Box sx={{ mt: 2 }}>
          <TextField
            fullWidth
            size="small"
            placeholder="Search"
            sx={{ mb: 2 }}
          />
          <List>
            {students.map((st, i) => (
              <ListItem key={i} button onClick={() => openStudentDetails(i)}>
                <Avatar src={st.photo} alt="P" sx={{ mr: 2 }}>
                  {st.firstName?.[0]}
                </Avatar>
                <ListItemText
                  primary={`${st.firstName} ${st.lastName}`}
                  secondary={`ID: ${st.id}`}
                />
              </ListItem>
            ))}
          </List>
          <Fab
            color="primary"
            sx={{ position: 'fixed', bottom: 20, right: 20 }}
            onClick={openAddStudent}
          >
            <AddIcon />
          </Fab>
        </Box>
      )}

      {/* Add Subject Dialog */}
      <Dialog open={showAddSubject} onClose={() => setShowAddSubject(false)}>
        <DialogTitle>Add New Subject</DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            label="Subject"
            value={newSubject}
            onChange={(e) => setNewSubject(e.target.value)}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowAddSubject(false)}>Cancel</Button>
          <Button variant="contained" onClick={addSubject}>
            Add
          </Button>
        </DialogActions>
      </Dialog>

      {/* Add Student Dialog */}
      <Dialog fullScreen open={showAddStudent} onClose={cancelAddStudent}>
        <AppBar sx={{ position: 'relative' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', p: 1 }}>
            <IconButton edge="start" color="inherit" onClick={cancelAddStudent}>
              <ArrowBackIcon />
            </IconButton>
            <Typography variant="h6" sx={{ flex: 1, textAlign: 'center' }}>
              Add Student
            </Typography>
          </Box>
        </AppBar>
        <Box sx={{ p: 2 }}>
          <Button variant="outlined" component="label" fullWidth sx={{ mb: 2 }}>
            {newStudent.photo ? 'Change Photo' : 'Upload Photo'}
            <input
              ref={fileInputRef}
              type="file"
              name="photo"
              accept="image/*"
              hidden
              onChange={handleStudentChange}
            />
          </Button>
          <TextField
            fullWidth
            label="Student ID"
            value={newStudent.id}
            disabled
            sx={{ mb: 2 }}
          />
          <TextField
            fullWidth
            label="First Name"
            name="firstName"
            value={newStudent.firstName}
            onChange={handleStudentChange}
            sx={{ mb: 2 }}
          />
          <TextField
            fullWidth
            label="Last Name"
            name="lastName"
            value={newStudent.lastName}
            onChange={handleStudentChange}
            sx={{ mb: 2 }}
          />
          <TextField
            fullWidth
            type="date"
            label="DOB"
            name="dob"
            value={newStudent.dob}
            onChange={handleStudentChange}
            InputLabelProps={{ shrink: true }}
            sx={{ mb: 2 }}
          />
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button fullWidth onClick={cancelAddStudent}>
              Cancel
            </Button>
            <Button fullWidth variant="contained" onClick={addStudent}>
              Save
            </Button>
          </Box>
        </Box>
      </Dialog>

      {/* Student Details */}
      <Dialog
        fullScreen
        open={showStudentDetails}
        onClose={closeStudentDetails}
      >
        <AppBar sx={{ position: 'relative' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', p: 1 }}>
            <IconButton
              edge="start"
              color="inherit"
              onClick={closeStudentDetails}
            >
              <ArrowBackIcon />
            </IconButton>
            <Typography variant="h6" sx={{ flex: 1, textAlign: 'center' }}>
              Student Details
            </Typography>
          </Box>
        </AppBar>
        {detailStudent && (
          <Box sx={{ p: 2 }}>
            <Tabs
              value={detailsTab}
              onChange={(e, v) => setDetailsTab(v)}
              centered
            >
              <Tab value="details" label="Details" />
              <Tab value="subjects" label="Subjects" />
            </Tabs>

            {detailsTab === 'details' && (
              <Box sx={{ mt: 2 }}>
                <TextField
                  fullWidth
                  label="Student ID"
                  value={detailStudent.id}
                  disabled
                  sx={{ mb: 2 }}
                />
                <TextField
                  fullWidth
                  label="First Name"
                  value={detailStudent.firstName}
                  onChange={(e) =>
                    setDetailStudent((p) => ({
                      ...p,
                      firstName: e.target.value,
                    }))
                  }
                  sx={{ mb: 2 }}
                />
                <TextField
                  fullWidth
                  label="Last Name"
                  value={detailStudent.lastName}
                  onChange={(e) =>
                    setDetailStudent((p) => ({
                      ...p,
                      lastName: e.target.value,
                    }))
                  }
                  sx={{ mb: 2 }}
                />
                <TextField
                  fullWidth
                  type="date"
                  label="DOB"
                  value={detailStudent.dob}
                  onChange={(e) =>
                    setDetailStudent((p) => ({ ...p, dob: e.target.value }))
                  }
                  InputLabelProps={{ shrink: true }}
                  sx={{ mb: 2 }}
                />
                <Box sx={{ display: 'flex', gap: 2 }}>
                  <Button fullWidth onClick={closeStudentDetails}>
                    Cancel
                  </Button>
                  <Button
                    fullWidth
                    variant="contained"
                    onClick={saveDetailStudent}
                  >
                    Save
                  </Button>
                </Box>
              </Box>
            )}

            {detailsTab === 'subjects' && (
              <Box sx={{ mt: 2 }}>
                <Button
                  variant="contained"
                  onClick={() => setShowAddScoreModal(true)}
                >
                  + Add Score
                </Button>
                <Box sx={{ mt: 2 }}>
                  {(detailStudent.scores || []).map((sc, idx) => {
                    const pct = getPercentage(sc.score, sc.maxScore);
                    const grade = getGrade(pct);
                    return (
                      <Card key={idx} sx={{ mb: 2 }}>
                        <CardContent>
                          <Typography variant="h6">{sc.subject}</Typography>
                          <Typography>
                            Score: {sc.score} / {sc.maxScore}
                          </Typography>
                          <Typography>Percent: {pct}%</Typography>
                          <Typography>Grade: {grade}</Typography>
                        </CardContent>
                      </Card>
                    );
                  })}
                </Box>
              </Box>
            )}
          </Box>
        )}
      </Dialog>

      {/* Add Score Dialog */}
      <Dialog
        open={showAddScoreModal}
        onClose={() => setShowAddScoreModal(false)}
      >
        <DialogTitle>Add Score</DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            label="Subject"
            name="subject"
            value={newScore.subject}
            onChange={(e) =>
              setNewScore((p) => ({ ...p, subject: e.target.value }))
            }
            sx={{ mb: 2 }}
          />
          <TextField
            fullWidth
            label="Score"
            type="number"
            name="score"
            value={newScore.score}
            onChange={(e) =>
              setNewScore((p) => ({ ...p, score: e.target.value }))
            }
            sx={{ mb: 2 }}
          />
          <TextField
            fullWidth
            label="Max Score"
            type="number"
            name="maxScore"
            value={newScore.maxScore}
            onChange={(e) =>
              setNewScore((p) => ({ ...p, maxScore: e.target.value }))
            }
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowAddScoreModal(false)}>Cancel</Button>
          <Button variant="contained" onClick={addScoreToStudent}>
            Add
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
