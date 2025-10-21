<<<<<<< HEAD
import { createClient } from 'https://esm.sh/@supabase/supabase-js'

const SUPABASE_URL = 'https://ebugqzhqudhljkpmvmeu.supabase.co'
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVidWdxemhxdWRobGprcG12bWV1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjEwNDc4MzQsImV4cCI6MjA3NjYyMzgzNH0.H7e9wsZvHOGpJK2fX-iVk5JF093RmwdBegS-OEkDj28'
const supabase = createClient(SUPABASE_URL, SUPABASE_KEY)

const form = document.getElementById('msgForm')
const messagesList = document.getElementById('messages')

// Load existing messages
async function loadMessages() {
  const { data, error } = await supabase.from('messages').select('*').order('id', { ascending: false })
  if (error) console.error(error)
  else {
    messagesList.innerHTML = ''
    data.forEach(msg => {
      const li = document.createElement('li')
      li.textContent = `${msg.name}: ${msg.message}`
      messagesList.appendChild(li)
    })
  }
}

// Handle form submit
form.addEventListener('submit', async (e) => {
  e.preventDefault()
  const name = document.getElementById('name').value
  const message = document.getElementById('message').value

  const { error } = await supabase.from('messages').insert([{ name, message }])
  if (error) alert('Error: ' + error.message)
  else {
    form.reset()
    loadMessages()
  }
})

// Initial load
loadMessages()

=======
import { createClient } from 'https://esm.sh/@supabase/supabase-js'

const SUPABASE_URL = 'https://ebugqzhqudhljkpmvmeu.supabase.co'
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVidWdxemhxdWRobGprcG12bWV1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjEwNDc4MzQsImV4cCI6MjA3NjYyMzgzNH0.H7e9wsZvHOGpJK2fX-iVk5JF093RmwdBegS-OEkDj28'
const supabase = createClient(SUPABASE_URL, SUPABASE_KEY)

const form = document.getElementById('msgForm')
const messagesList = document.getElementById('messages')

// Load existing messages
async function loadMessages() {
  const { data, error } = await supabase.from('messages').select('*').order('id', { ascending: false })
  if (error) console.error(error)
  else {
    messagesList.innerHTML = ''
    data.forEach(msg => {
      const li = document.createElement('li')
      li.textContent = `${msg.name}: ${msg.message}`
      messagesList.appendChild(li)
    })
  }
}

// Handle form submit
form.addEventListener('submit', async (e) => {
  e.preventDefault()
  const name = document.getElementById('name').value
  const message = document.getElementById('message').value

  const { error } = await supabase.from('messages').insert([{ name, message }])
  if (error) alert('Error: ' + error.message)
  else {
    form.reset()
    loadMessages()
  }
})

// Initial load
loadMessages()
>>>>>>> ba26a15047423059cb51a3bc9204a47932dc144e
