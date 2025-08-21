
// Style your elements here
import styled from 'styled-components'

// Main App container
export const AppContainer = styled.div`
  min-height: 100vh;
  background-color: #f9fafb;
  padding: 40px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  font-family: 'Roboto', sans-serif;
`

// Heading: "Notes"
export const NotesHeading = styled.h1`
  color: #1e293b;
  font-size: 32px;
  margin-bottom: 24px;
  font-family: 'Bree Serif';
`

// Form for adding notes
export const Form = styled.form`
  background-color: #ffffff;
  padding: 24px;
  border-radius: 12px;
  box-shadow: 0px 4px 12px rgba(0, 0, 0, 0.05);
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
  max-width: 500px;
  margin-bottom: 32px;
`

// Input fields
export const Input = styled.input`
  padding: 12px 16px;
  font-size: 16px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  background-color: #f1f5f9;
  outline: none;

  ::placeholder {
    color: #94a3b8;
  }
`

export const TextArea = styled.textarea`
  padding: 12px 16px;
  font-size: 16px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  background-color: #f1f5f9;
  outline: none;

  ::placeholder {
    color: #94a3b8;
  }
`

// Button to add note
export const Button = styled.button`
  background-color: #3b82f6;
  color: #ffffff;
  font-size: 14px;
  padding: 10px 16px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  align-self: flex-start;
  transition: background-color 0.3s ease;

  &:hover {
    background-color: #2563eb;
  }
`

// Container for notes list
export const NotesContainer = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  max-width: 1000px;
  width: 100%;
  justify-content: center;
  padding: 0;
  list-style-type: none;
`

// Empty state container
export const EmptyNotesContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 40px;
`

export const EmptyNotesImage = styled.img`
  width: 200px;
  margin-bottom: 20px;
`

export const EmptyNotesHeading = styled.h2`
  color: #334155;
  font-size: 20px;
  margin-bottom: 8px;
`

export const EmptyNotesPara = styled.p`
  color: #64748b;
  font-size: 16px;
`
