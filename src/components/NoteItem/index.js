// Write your code here
import {NotesListItem, ListItemHeading, ListItemPara} from './styledComponents'

const NoteItem = props => {
  const {noteDetails} = props
  const {title, note} = noteDetails

  return (
    <NotesListItem>
      <ListItemHeading>{title}</ListItemHeading>
      <ListItemPara>{note}</ListItemPara>
    </NotesListItem>
  )
}

export default NoteItem
