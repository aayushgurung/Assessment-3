"use strict";

function jobDetailsLink(job) {
  return "jobs.html#" + encodeURIComponent(job.id);
}

function setJobLink(link, href, label) {
  link.href = href;
  link.setAttribute("aria-label", label);
}

function fillJobHeading(card, job) {
  card.querySelector("[data-type]").textContent = job.type;
  card.querySelector("[data-title]").textContent = job.title;
  card.querySelector("[data-meta]").textContent = job.employer + " · " + job.city;
}

function showFeaturedJobs(container) {
  const template = document.querySelector("#featured-template");

  vacancies.filter(job => job.featured).forEach(job => {
    const card = template.content.cloneNode(true);
    fillJobHeading(card, job);
    setJobLink(card.querySelector("[data-role]"), jobDetailsLink(job), "View role: " + job.title);
    container.append(card);
  });
}

function addListItems(list, items) {
  items.forEach(text => {
    const item = document.createElement("li");
    item.textContent = text;
    list.append(item);
  });
}

function showJobListings(container) {
  const template = document.querySelector("#job-template");
  const search = document.querySelector("#job-search");
  const type = document.querySelector("#job-type");
  const clear = document.querySelector("#clear-filters");
  const status = document.querySelector("#job-count");
  const empty = document.querySelector("#empty-state");

  const cards = vacancies.map(job => {
    const card = template.content.firstElementChild.cloneNode(true);
    card.id = job.id;
    fillJobHeading(card, job);
    card.querySelector("[data-description]").textContent = job.description;
    setJobLink(card.querySelector("[data-apply]"), "apply.html?job=" + encodeURIComponent(job.id),
      "Apply for this role: " + job.title);
    addListItems(card.querySelector("[data-duties]"), job.duties);
    addListItems(card.querySelector("[data-requirements]"), job.requirements);
    container.append(card);
    return { job, card };
  });

  const jobTypes = new Set(vacancies.map(job => job.type));
  Array.from(jobTypes).sort().forEach(label => type.add(new Option(label, label)));

  function updateResults() {
    const query = search.value.trim().toLocaleLowerCase("en-AU");
    let matches = 0;

    cards.forEach(({ job, card }) => {
      const titleMatches = job.title.toLocaleLowerCase("en-AU").includes(query);
      const employerMatches = job.employer.toLocaleLowerCase("en-AU").includes(query);
      const typeMatches = !type.value || job.type === type.value;
      card.hidden = !(typeMatches && (titleMatches || employerMatches));
      if (!card.hidden) matches += 1;
    });

    status.textContent = matches === 1 ? "1 job found" : matches + " jobs found";
    empty.hidden = matches !== 0;
  }

  function clearFilters() {
    search.value = "";
    type.value = "";
    updateResults();
  }

  function openLinkedJob() {
    // The vacancy cards are generated after the document's first fragment lookup.
    const match = cards.find(({ job }) => "#" + encodeURIComponent(job.id) === location.hash);
    if (!match) return;

    const { card } = match;
    if (card.hidden) clearFilters();
    card.querySelector("details").open = true;
    card.querySelector("[data-title]").focus({ preventScroll: true });
    card.scrollIntoView({ block: "start" });
  }

  search.addEventListener("input", updateResults);
  type.addEventListener("change", updateResults);
  clear.addEventListener("click", () => {
    clearFilters();
    search.focus();
  });
  window.addEventListener("hashchange", openLinkedJob);
  document.querySelector("#job-filters").hidden = false;
  updateResults();
  // Let the browser finish the initial fragment navigation before moving focus.
  window.addEventListener("load", () => requestAnimationFrame(openLinkedJob), { once: true });
}

function showGallery(container) {
  const template = document.querySelector("#gallery-template");
  const dialog = document.querySelector("#photo-dialog");
  const dialogTitle = document.querySelector("#photo-title");
  const largePhoto = document.querySelector("#large-photo");
  const photoCaption = document.querySelector("#photo-caption");
  let activeThumbnail;

  vacancies.filter(job => job.photo).forEach(job => {
    const card = template.content.cloneNode(true);
    const button = card.querySelector("button");
    const image = card.querySelector("img");
    const { photo } = job;

    button.setAttribute("aria-label", "Enlarge photo: " + job.title);
    image.alt = photo.alt;
    image.src = photo.thumbnail;
    card.querySelector("[data-title]").textContent = job.title;
    card.querySelector("[data-caption]").textContent = photo.caption;
    setJobLink(card.querySelector("[data-role]"), jobDetailsLink(job), "View role: " + job.title);

    button.addEventListener("click", () => {
      activeThumbnail = button;
      dialogTitle.textContent = job.title;
      largePhoto.alt = photo.alt;
      largePhoto.src = photo.full;
      photoCaption.textContent = photo.caption;
      dialog.showModal();
    });

    container.append(card);
  });

  document.querySelector("#close-photo").addEventListener("click", () => dialog.close());
  dialog.addEventListener("close", () => activeThumbnail.focus());
}

function fieldError(field) {
  if (!field.value.trim()) return field.dataset.error;
  if (field.validity.typeMismatch) return "Enter an email in the format name@example.com.";
  if (field.validity.tooLong) return "Use " + field.maxLength + " characters or fewer.";
  return "";
}

function showFieldError(field, message) {
  const errorId = field.getAttribute("aria-describedby").split(" ").pop();
  const error = document.getElementById(errorId);
  error.textContent = message;
  error.hidden = !message;

  if (message) {
    field.setAttribute("aria-invalid", "true");
  } else {
    field.removeAttribute("aria-invalid");
  }
}

function enablePracticeForm(form, confirmationMessage, onSuccess) {
  const fieldset = form.querySelector("fieldset");
  const fields = Array.from(form.querySelectorAll("[data-error]"));
  const status = form.querySelector(".form-status");

  fields.forEach(field => {
    field.addEventListener("input", () => {
      if (field.hasAttribute("aria-invalid")) showFieldError(field, fieldError(field));
      if (status.dataset.state === "success") {
        status.textContent = "";
        delete status.dataset.state;
      }
    });
  });

  form.addEventListener("submit", event => {
    // These demo forms have no named fields or server endpoint.
    event.preventDefault();
    const invalidFields = fields.filter(field => {
      const message = fieldError(field);
      showFieldError(field, message);
      return Boolean(message);
    });

    if (invalidFields.length) {
      status.dataset.state = "error";
      status.textContent = "Please fix the fields marked with an error.";
      invalidFields[0].focus();
      return;
    }

    const message = confirmationMessage();
    form.reset();
    if (onSuccess) onSuccess();
    status.dataset.state = "success";
    status.textContent = message;
  });

  // Enable interaction only after the local submit handler is attached.
  fieldset.disabled = false;
}

function prepareApplication(form) {
  const select = document.querySelector("#application-role");
  vacancies.forEach(job => select.add(new Option(job.title, job.id)));

  const requestedRole = new URLSearchParams(location.search).get("job");
  const incomingJob = vacancies.find(job => job.id === requestedRole);
  if (incomingJob) {
    select.value = incomingJob.id;
  } else if (requestedRole !== null) {
    document.querySelector("#role-hint").hidden = false;
    select.setAttribute("aria-describedby", "role-hint role-error");
  }

  const example = vacancies.find(job => job.statementExample);
  if (example) {
    const link = document.querySelector("#example-role");
    link.href = jobDetailsLink(example);
    link.textContent = example.title;
    document.querySelector("#example-statement").textContent = example.statementExample;
    document.querySelector("#application-example").hidden = false;
  }

  let submittedRole;
  enablePracticeForm(form, () => {
    submittedRole = vacancies.find(job => job.id === select.value);
    return "Practice application complete for " + submittedRole.title + ". No application was sent.";
  }, () => {
    select.value = submittedRole.id;
  });
}

const featuredJobs = document.querySelector("#featured-jobs");
const jobList = document.querySelector("#job-list");
const workplaceGallery = document.querySelector("#workplace-gallery");
const applicationForm = document.querySelector("#application-form");
const contactForm = document.querySelector("#contact-form");

if (featuredJobs) showFeaturedJobs(featuredJobs);
if (jobList) showJobListings(jobList);
if (workplaceGallery) showGallery(workplaceGallery);
if (applicationForm) prepareApplication(applicationForm);
if (contactForm) {
  enablePracticeForm(contactForm, () => "Practice enquiry complete. No message was sent.");
}
