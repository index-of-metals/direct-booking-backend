Revisions to the BDD Plan And Responses To Open Questions
- There should be 3 states for payments: no payment, partial payment (also used for people who have put a deposit on their stay) and completed.
- In addition to the acceptance tests, we need unit tests. Unit tests should be handled with Jest and Keystone's native testing environment.
- Admin UI integration tests, if they become necessary necessary, should be handled with React Testing Library
- Use Sqlite for the tests and MySql for CI/CD and production. The Keystone documentation uses Jest, and sets the test database url as file:./test-${process.env.JEST_WORKER_ID}.db so that tests can use one database per Jest worker thred and run each suite in parallel. This seems like a good plan.
- Mock stripe calls for unit and integration tests, once we get closer to deploying we will start to use Stripe testing API for acceptance/e2e tests.
- Implement a simple authentication scheme for the tests
- Create seed scripts for sample datad