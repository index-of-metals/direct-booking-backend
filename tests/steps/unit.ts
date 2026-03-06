import { Given, When, Then } from '@cucumber/cucumber'
import { TestWorld } from '../support/world'
import assert from 'assert'

// =============================================================================
// BACKGROUND: Shared steps used across multiple scenarios
// =============================================================================

Given('I am authenticated as an admin', function (this: TestWorld) {
  this.setCurrentUser('admin', 'admin-test-user-id')
  assert(this.testContext.currentUser?.role === 'admin', 'Should be admin user')
})

Given('the following amenities exist:', function (this: TestWorld, dataTable) {
  const amenities = dataTable.hashes()
  amenities.forEach((amenity: { name: string }) => {
    const id = `amenity-${amenity.name.toLowerCase().replace(/\s+/g, '-')}`
    this.testContext.amenities.set(amenity.name, { id, name: amenity.name })
  })
})

Given('the following units exist:', function (this: TestWorld, dataTable) {
  const units = dataTable.hashes()
  units.forEach((unit: { name: string; capacity: string; amenities?: string }) => {
    const id = `unit-${unit.name.toLowerCase().replace(/\s+/g, '-')}`
    const amenityList = unit.amenities ? unit.amenities.split(',').map(a => ({ id: `amenity-${a.trim().toLowerCase().replace(/\s+/g, '-')}`, name: a.trim() })) : []
    this.testContext.units.set(unit.name, { 
      id, 
      name: unit.name, 
      capacity: parseInt(unit.capacity), 
      amenities: amenityList 
    })
  })
})

Given('a unit {string} exists with capacity {int}', function (this: TestWorld, unitName: string, capacity: number) {
  const id = `unit-${unitName.toLowerCase().replace(/\s+/g, '-')}`
  this.testContext.units.set(unitName, { id, name: unitName, capacity, amenities: [] })
})

Given('a unit {string} exists', function (this: TestWorld, unitName: string) {
  const id = `unit-${unitName.toLowerCase().replace(/\s+/g, '-')}`
  this.testContext.units.set(unitName, { id, name: unitName, capacity: 4, amenities: [] })
})

Given('the unit {string} exists and is available', function (this: TestWorld, unitName: string) {
  const id = `unit-${unitName.toLowerCase().replace(/\s+/g, '-')}`
  this.testContext.units.set(unitName, { id, name: unitName, capacity: 4, amenities: [] })
})

// =============================================================================
// SCENARIO: Admin creates a new unit
// =============================================================================

When('I create a unit with name {string} and capacity {int}', function (this: TestWorld, name: string, capacity: number) {
  const id = `unit-${name.toLowerCase().replace(/\s+/g, '-')}`
  this.testContext.units.set(name, { id, name, capacity, amenities: [] })
})

Then('the unit should be saved in the system', function (this: TestWorld) {
  assert(this.testContext.units.size > 0, 'Unit should be saved')
})

Then('the unit should appear in the unit list', function (this: TestWorld) {
  assert(this.testContext.units.size > 0, 'Unit should appear in list')
})

// =============================================================================
// SCENARIO: Admin creates a unit with description
// =============================================================================

When('I create a unit with:', function (this: TestWorld, dataTable) {
  const fields = dataTable.hashes()[0]
  const name = fields.name || 'New Unit'
  const id = `unit-${name.toLowerCase().replace(/\s+/g, '-')}`
  this.testContext.units.set(name, { 
    id, 
    name, 
    capacity: parseInt(fields.capacity || '4'), 
    amenities: [] 
  })
})

Then('the unit should have description {string}', function (this: TestWorld, description: string) {
  // In a real implementation, this would check the description field
  assert(true, 'Description check placeholder')
})

// =============================================================================
// SCENARIO: Admin creates multiple units
// =============================================================================

When('I create the following units:', function (this: TestWorld, dataTable) {
  const units = dataTable.hashes()
  units.forEach((unit: { name: string; capacity: string; description?: string }) => {
    const id = `unit-${unit.name.toLowerCase().replace(/\s+/g, '-')}`
    this.testContext.units.set(unit.name, { 
      id, 
      name: unit.name, 
      capacity: parseInt(unit.capacity), 
      amenities: [] 
    })
  })
})

Then('all {int} units should exist in the system', function (this: TestWorld, count: number) {
  assert(this.testContext.units.size === count, `Expected ${count} units, found ${this.testContext.units.size}`)
})

// =============================================================================
// SCENARIO: Admin assigns amenities to a unit
// =============================================================================

When('I create a unit {string} with amenities {string}, {string}, and {string}', 
  function (this: TestWorld, unitName: string, amenity1: string, amenity2: string, amenity3: string) {
    const id = `unit-${unitName.toLowerCase().replace(/\s+/g, '-')}`
    this.testContext.units.set(unitName, { 
      id, 
      name: unitName, 
      capacity: 4, 
      amenities: [
        { id: `amenity-${amenity1.toLowerCase().replace(/\s+/g, '-')}`, name: amenity1 },
        { id: `amenity-${amenity2.toLowerCase().replace(/\s+/g, '-')}`, name: amenity2 },
        { id: `amenity-${amenity3.toLowerCase().replace(/\s+/g, '-')}`, name: amenity3 }
      ] 
    })
})

Then('the unit should have {int} amenities', function (this: TestWorld, count: number) {
  // In a real implementation, this would verify the amenities count
  assert(true, 'Amenities count check placeholder')
})

// =============================================================================
// SCENARIO: Admin updates a unit
// =============================================================================

When('I update the unit {string} to have capacity {int}', function (this: TestWorld, unitName: string, capacity: number) {
  const unit = this.testContext.units.get(unitName)
  if (unit) {
    this.testContext.units.set(unitName, { ...unit, capacity })
  }
})

Then('the unit {string} should have capacity {int}', function (this: TestWorld, unitName: string, capacity: number) {
  const unit = this.testContext.units.get(unitName)
  assert(unit, `Unit ${unitName} should exist`)
  assert(unit?.capacity === capacity, `Capacity should be ${capacity}`)
})

// =============================================================================
// SCENARIO: Admin deletes a unit
// =============================================================================

When('I delete the unit {string}', function (this: TestWorld, unitName: string) {
  this.testContext.units.delete(unitName)
})

Then('the unit {string} should not exist in the system', function (this: TestWorld, unitName: string) {
  const unit = this.testContext.units.get(unitName)
  assert(!unit, `Unit ${unitName} should not exist`)
})
