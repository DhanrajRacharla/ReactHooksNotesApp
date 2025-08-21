// Style your elements here
import styled from 'styled-components'

// Individual note item container
export const NotesListItem = styled.li`
  background-color: #ffffff;
  border-radius: 12px;
  padding: 20px;
  width: 250px;
  box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.05);
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
`

// Note title
export const ListItemHeading = styled.h3`
  font-size: 18px;
  color: #1e293b;
  margin-bottom: 10px;
`

// Note content
export const ListItemPara = styled.p`
  font-size: 15px;
  color: #475569;
  line-height: 1.5;
`