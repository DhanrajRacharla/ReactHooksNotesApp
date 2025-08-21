// Write your code here
import {useState} from 'react'
import {v4 as uuid} from 'uuid'

import NoteItem from '../NoteItem'

import {
  AppContainer,
  NotesHeading,
  Form,
  Input,
  TextArea,
  Button,
  NotesContainer,
  EmptyNotesContainer,
  EmptyNotesImage,
  EmptyNotesHeading,
  EmptyNotesPara,
} from './styledComponents'

const Notes = () => {
  const [titleInput, setTitle] = useState('')
  const [noteInput, setNoteInput] = useState('')
  const [notesList, setNotesList] = useState([])

  const addNote = e => {
    e.preventDefault()
    const newNote = {id: uuid(), title: titleInput, note: noteInput}
    setNotesList(prevState => [...prevState, newNote])
    setTitle('')
    setNoteInput('')
  }

  return (
    <AppContainer>
      <NotesHeading>Notes</NotesHeading>
      <Form onSubmit={addNote}>
        <Input
          value={titleInput}
          placeholder="Title"
          onChange={e => setTitle(e.target.value)}
        />
        <TextArea
          rows={5}
          cols={50}
          value={noteInput}
          placeholder="Take a Note..."
          onChange={e => setNoteInput(e.target.value)}
        ></TextArea>
        <Button type="submit" onClick={addNote}>
          Add
        </Button>
      </Form>
      {notesList.length > 0 ? (
        <NotesContainer>
          {notesList.map(each => (
            <NoteItem key={each.id} noteDetails={each} />
          ))}
        </NotesContainer>
      ) : (
        <EmptyNotesContainer>
          <EmptyNotesImage
            src="https://assets.ccbp.in/frontend/hooks/empty-notes-img.png"
            alt="notes empty"
          />
          <EmptyNotesHeading>No Notes Yet</EmptyNotesHeading>
          <EmptyNotesPara>Notes you add will appear here</EmptyNotesPara>
        </EmptyNotesContainer>
      )}
    </AppContainer>
  )
}

export default Notes