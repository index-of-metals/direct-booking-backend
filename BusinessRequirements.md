This is an administrative web application that uses KeystoneJS to allow owners of multi-unit vacation rental properties to manage booking, payment, guests currently staying at the property and their status (booking, payment status, current stay duration, if they have checked out, issues reported by the customer, etc).

Requirements:
- Admins should have a calendar that shows when the property is occupied and when it is (individual calendars per unit and a master calendar assembled from the smaller calendars)
- Admins should have a list of guests that includes: their name, email address, phone number, which unit they are staying in, their payment details and payment history, if they have stayed at the property before, and any notes the property manager would like to create
- Any issues reported by guests to the property manager
- Admins should also have a record of all past guest interactions, payments, reported issues etc.
- Integration with Property Management System/ability to list on Online Tourism Agencies
- Payments should be handled by Stripe. Payment information should not be stored in the database to protect client's confidentiality in case of a data breach.

Objects:
- Guest
- Stay
- Note
- Property
- Calendar
- Unit

Architecture:
- Each property should have its own page which shows the calendar for the property. The property page should also list all units, each of which has its own calendar.
- There should be a page for current guests and a page for past guests.
- There should be a page for all issues reported to the property manager including status as ongoing or resolved.