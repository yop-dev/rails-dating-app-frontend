<template>
  <div class="register-container">
    <div class="register-card">
      <!-- Logo/Brand -->
      <div class="register-header">
        <div class="logo">🔥</div>
        <h1>Create Account</h1>
        <p>Join the dating revolution</p>
      </div>

      <!-- Progress Indicator -->
      <div class="progress-container">
        <div class="progress-steps">
          <div
            v-for="(step, index) in steps"
            :key="index"
            class="step"
            :class="{
              active: currentStep === index,
              completed: currentStep > index,
            }"
          >
            {{ index + 1 }}
          </div>
        </div>
        <div class="step-title">
          <h3>{{ steps[currentStep] }}</h3>
        </div>
      </div>

      <!-- Registration Form -->
      <div class="register-form">
        <!-- Step 1: Basic Information -->
        <div v-show="currentStep === 0" class="step-content">
          <div class="form-row">
            <div class="form-group">
              <label for="firstName">First Name</label>
              <input
                id="firstName"
                v-model="form.firstName"
                type="text"
                placeholder="John"
                :disabled="authStore.loading"
              />
              <p v-if="errors.firstName" class="error">{{ errors.firstName }}</p>
            </div>
            <div class="form-group">
              <label for="lastName">Last Name</label>
              <input
                id="lastName"
                v-model="form.lastName"
                type="text"
                placeholder="Doe"
                :disabled="authStore.loading"
              />
              <p v-if="errors.lastName" class="error">{{ errors.lastName }}</p>
            </div>
          </div>

          <div class="form-group">
            <label for="email">Email Address</label>
            <input
              id="email"
              v-model="form.email"
              type="email"
              placeholder="john@example.com"
              :disabled="authStore.loading"
            />
            <p v-if="errors.email" class="error">{{ errors.email }}</p>
          </div>

          <div class="form-group">
            <label for="mobileNumber">Mobile Number</label>
            <input
              id="mobileNumber"
              v-model="form.mobileNumber"
              type="tel"
              placeholder="+1234567890"
              :disabled="authStore.loading"
            />
            <p v-if="errors.mobileNumber" class="error">{{ errors.mobileNumber }}</p>
          </div>

          <div class="form-group">
            <label for="password">Password</label>
            <div class="password-container">
              <input
                id="password"
                v-model="form.password"
                :type="showPassword ? 'text' : 'password'"
                placeholder="Create a strong password"
                :disabled="authStore.loading"
              />
              <button type="button" @click="showPassword = !showPassword" class="password-toggle">
                {{ showPassword ? "🙈" : "👁️" }}
              </button>
            </div>
            <p v-if="errors.password" class="error">{{ errors.password }}</p>
          </div>
        </div>

        <!-- Step 2: Personal Information -->
        <div v-show="currentStep === 1" class="step-content">
          <div class="form-group">
            <label for="birthdate">Date of Birth</label>
            <input
              id="birthdate"
              v-model="form.birthdate"
              type="date"
              :max="maxBirthdate"
              :disabled="authStore.loading"
            />
            <p v-if="errors.birthdate" class="error">{{ errors.birthdate }}</p>
          </div>

          <div class="form-group">
            <label for="sexualOrientation">Sexual Orientation</label>
            <select
              id="sexualOrientation"
              v-model="form.sexualOrientation"
              :disabled="authStore.loading"
            >
              <option value="">Select your orientation</option>
              <option value="heterosexual">Heterosexual</option>
              <option value="homosexual">Homosexual</option>
              <option value="bisexual">Bisexual</option>
              <option value="pansexual">Pansexual</option>
              <option value="asexual">Asexual</option>
              <option value="questioning">Questioning</option>
              <option value="other">Other</option>
            </select>
            <p v-if="errors.sexualOrientation" class="error">{{ errors.sexualOrientation }}</p>
          </div>

          <div class="form-group">
            <label>Gender</label>
            <div class="button-group">
              <button
                v-for="gender in genderOptions"
                :key="gender.value"
                type="button"
                @click="form.gender = gender.value"
                :class="['option-btn', { active: form.gender === gender.value }]"
                :disabled="authStore.loading"
              >
                {{ gender.emoji }} {{ gender.label }}
              </button>
            </div>
            <p v-if="errors.gender" class="error">{{ errors.gender }}</p>
          </div>

          <div class="form-group">
            <label>Looking For</label>
            <div class="button-group">
              <button
                v-for="interest in genderInterestOptions"
                :key="interest.value"
                type="button"
                @click="form.genderInterest = interest.value"
                :class="['option-btn', { active: form.genderInterest === interest.value }]"
                :disabled="authStore.loading"
              >
                {{ interest.label }}
              </button>
            </div>
            <p v-if="errors.genderInterest" class="error">{{ errors.genderInterest }}</p>
          </div>
        </div>

        <!-- Step 3: Bio & Location -->
        <div v-show="currentStep === 2" class="step-content">
          <div class="form-group">
            <label for="location">Location</label>
            <input
              id="location"
              v-model="form.location"
              type="text"
              placeholder="Enter your city, state/region"
              :disabled="authStore.loading"
            />
            <p v-if="errors.location" class="error">{{ errors.location }}</p>
          </div>

          <div class="form-group">
            <label for="school">School (Optional)</label>
            <input
              id="school"
              v-model="form.school"
              type="text"
              placeholder="Your school or university"
              :disabled="authStore.loading"
            />
          </div>

          <div class="form-group">
            <label for="bio">Tell us about yourself</label>
            <textarea
              id="bio"
              v-model="form.bio"
              rows="6"
              maxlength="500"
              placeholder="Write something interesting about yourself... What are your hobbies? What are you passionate about?"
              :disabled="authStore.loading"
            ></textarea>
            <div class="bio-footer">
              <p v-if="errors.bio" class="error">{{ errors.bio }}</p>
              <p class="character-count">{{ form.bio.length }}/500</p>
            </div>
          </div>

          <div class="bio-tips">
            <h4>💡 Tips for a great bio:</h4>
            <ul>
              <li>Mention your hobbies and interests</li>
              <li>Share what makes you unique</li>
              <li>Keep it positive and authentic</li>
              <li>Add a touch of humor if that's you!</li>
            </ul>
          </div>
        </div>

        <!-- Step 4: Upload Photos -->
        <div v-show="currentStep === 3" class="step-content">
          <div class="photo-upload-section">
            <h4>Add Your Photos</h4>
            <p class="photo-instructions">
              Upload 1-5 photos. Your first photo will be your main profile picture.
            </p>
            
            <div class="photo-grid">
              <div 
                v-for="(photo, index) in photoSlots" 
                :key="index"
                class="photo-slot"
                :class="{ 'has-photo': photo, 'is-primary': index === 0 && photo }"
              >
                <div v-if="!photo" class="photo-upload-placeholder">
                  <input 
                    :id="`photo-${index}`"
                    type="file" 
                    accept="image/*" 
                    @change="(event) => handlePhotoUpload(event, index)"
                    class="photo-input"
                    :disabled="authStore.loading"
                  />
                  <label :for="`photo-${index}`" class="photo-label">
                    <div class="upload-icon">📷</div>
                    <span v-if="index === 0">Main Photo</span>
                    <span v-else>Photo {{ index + 1 }}</span>
                    <div class="required-badge" v-if="index === 0">Required</div>
                  </label>
                </div>
                
                <div v-else class="photo-preview">
                  <img :src="photo.preview" :alt="`Photo ${index + 1}`" />
                  <div class="photo-overlay">
                    <button 
                      type="button" 
                      @click="removePhoto(index)"
                      class="remove-photo-btn"
                      :disabled="authStore.loading"
                    >
                      ❌
                    </button>
                  </div>
                  <div v-if="index === 0" class="primary-badge">Main Photo</div>
                </div>
              </div>
            </div>
            
            <p v-if="errors.photos" class="error">{{ errors.photos }}</p>
            
            <div class="photo-tips">
              <h4>📸 Photo Tips:</h4>
              <ul>
                <li>Use high-quality, clear photos</li>
                <li>Show your face clearly in your main photo</li>
                <li>Include variety - close-ups and full body</li>
                <li>Smile and look friendly!</li>
                <li>Avoid group photos as your main picture</li>
              </ul>
            </div>
          </div>
        </div>

        <!-- Error Message -->
        <div v-if="authStore.error" class="error-message">
          {{ authStore.error }}
        </div>

        <!-- Navigation Buttons -->
        <div class="nav-buttons">
          <button
            v-if="currentStep > 0"
            type="button"
            @click="goBack"
            class="back-btn"
            :disabled="authStore.loading"
          >
            Previous
          </button>
          <div v-else class="spacer"></div>

          <button type="button" @click="handleNext" :disabled="authStore.loading" class="next-btn">
            <div v-if="authStore.loading" class="loading">
              <div class="spinner"></div>
              Creating Account...
            </div>
            <span v-else-if="currentStep < steps.length - 1">Next</span>
            <span v-else>Create Account</span>
          </button>
        </div>
      </div>

      <!-- Login Link -->
      <div class="footer">
        <p>
          Already have an account?
          <router-link to="/login" class="login-link">Sign in</router-link>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, computed } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "@/stores/auth";

const router = useRouter();
const authStore = useAuthStore();

const currentStep = ref(0);
const showPassword = ref(false);

const steps = ["Basic Information", "Personal Details", "Location & Bio", "Upload Photos"];

const form = reactive({
  firstName: "",
  lastName: "",
  email: "",
  mobileNumber: "",
  password: "",
  birthdate: "",
  gender: "",
  sexualOrientation: "",
  genderInterest: "",
  bio: "",
  location: "",
  school: "",
});

// Photo upload state
const photoSlots = ref(Array(5).fill(null)) // 5 photo slots
const uploadedPhotos = ref([]) // Store actual File objects for upload

const errors = reactive({
  firstName: "",
  lastName: "",
  email: "",
  mobileNumber: "",
  password: "",
  birthdate: "",
  gender: "",
  sexualOrientation: "",
  genderInterest: "",
  bio: "",
  location: "",
  photos: "",
});

const genderOptions = [
  { value: "male", label: "Male", emoji: "👨" },
  { value: "female", label: "Female", emoji: "👩" },
  { value: "gay", label: "Gay", emoji: "🏳️‍🌈" },
];

const genderInterestOptions = [
  { value: "male", label: "Male" },
  { value: "female", label: "Female" },
  { value: "gay", label: "Gay" },
];

// Calculate max birthdate (must be 18+)
const maxBirthdate = computed(() => {
  const date = new Date();
  date.setFullYear(date.getFullYear() - 18);
  return date.toISOString().split("T")[0];
});

const clearErrors = () => {
  errors.firstName = "";
  errors.lastName = "";
  errors.email = "";
  errors.mobileNumber = "";
  errors.password = "";
  errors.birthdate = "";
  errors.gender = "";
  errors.sexualOrientation = "";
  errors.genderInterest = "";
  errors.bio = "";
  errors.location = "";
  errors.photos = "";
};

const validateStep = (step: number) => {
  clearErrors();
  let isValid = true;

  console.log(`Validating step ${step}`);

  if (step === 0) {
    // Basic Information - simplified validation
    if (!form.firstName.trim()) {
      errors.firstName = "First name is required";
      isValid = false;
    }
    if (!form.lastName.trim()) {
      errors.lastName = "Last name is required";
      isValid = false;
    }
    if (!form.email.trim()) {
      errors.email = "Email is required";
      isValid = false;
    }
    if (!form.mobileNumber.trim()) {
      errors.mobileNumber = "Mobile number is required";
      isValid = false;
    }
    if (!form.password.trim()) {
      errors.password = "Password is required";
      isValid = false;
    }
  } else if (step === 1) {
    // Personal Information
    if (!form.birthdate) {
      errors.birthdate = "Date of birth is required";
      isValid = false;
    }
    if (!form.gender) {
      errors.gender = "Please select your gender";
      isValid = false;
    }
    if (!form.sexualOrientation) {
      errors.sexualOrientation = "Please select your sexual orientation";
      isValid = false;
    }
    if (!form.genderInterest) {
      errors.genderInterest = "Please select who you are looking for";
      isValid = false;
    }
  } else if (step === 2) {
    // Bio & Location
    if (!form.location.trim()) {
      errors.location = "Location is required";
      isValid = false;
    }
    if (!form.bio.trim()) {
      errors.bio = "Please write something about yourself";
      isValid = false;
    }
  } else if (step === 3) {
    // Photos
    const uploadedCount = uploadedPhotos.value.length;
    if (uploadedCount === 0) {
      errors.photos = "Please upload at least 1 photo";
      isValid = false;
    } else if (uploadedCount > 5) {
      errors.photos = "You can upload maximum 5 photos";
      isValid = false;
    }
  }

  console.log(`Step ${step} validation result:`, isValid);
  return isValid;
};

const goBack = () => {
  if (currentStep.value > 0) {
    currentStep.value--;
  }
};

const handleNext = async () => {
  console.log("handleNext called, currentStep:", currentStep.value);

  if (!validateStep(currentStep.value)) {
    console.log("Validation failed");
    return;
  }

  if (currentStep.value < steps.length - 1) {
    console.log("Moving to next step");
    currentStep.value++;
  } else {
    console.log("Final step - submitting registration");
    await handleRegister();
  }
};

const handleRegister = async () => {
  authStore.clearError();

  try {
    const result = await authStore.register({
      firstName: form.firstName,
      lastName: form.lastName,
      email: form.email,
      mobileNumber: form.mobileNumber,
      password: form.password,
      birthdate: form.birthdate,
      gender: form.gender,
      sexualOrientation: form.sexualOrientation,
      genderInterest: form.genderInterest,
      bio: form.bio,
      location: form.location,
      school: form.school,
      photos: uploadedPhotos.value, // Add photos to the payload
    });

    if (result.success) {
      alert("Registration successful! You are now logged in.");
      router.push("/dashboard");
    }
  } catch (error) {
    console.error("Registration error:", error);
  }
};

// Photo upload functions
const handlePhotoUpload = (event, index) => {
  const file = event.target.files?.[0];
  if (!file) return;

  // Validate file type
  if (!file.type.startsWith('image/')) {
    errors.photos = 'Please upload only image files';
    return;
  }

  // Validate file size (max 5MB)
  if (file.size > 5 * 1024 * 1024) {
    errors.photos = 'Image size must be less than 5MB';
    return;
  }

  // Create preview URL
  const reader = new FileReader();
  reader.onload = (e) => {
    // Add to photo slots for display
    photoSlots.value[index] = {
      file,
      preview: e.target.result
    };
    
    // Update uploaded photos array
    updateUploadedPhotos();
  };
  reader.readAsDataURL(file);
  
  // Clear any previous errors
  errors.photos = '';
};

const removePhoto = (index) => {
  photoSlots.value[index] = null;
  updateUploadedPhotos();
  
  // Reset the file input
  const input = document.getElementById(`photo-${index}`);
  if (input) input.value = '';
};

const updateUploadedPhotos = () => {
  uploadedPhotos.value = photoSlots.value
    .filter(slot => slot !== null)
    .map(slot => slot.file);
};
</script>

<style scoped>
.register-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #fd5068, #ff7854);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
}

.register-card {
  background: white;
  border-radius: 1rem;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
  width: 100%;
  max-width: 32rem;
  padding: 2rem;
  animation: slideUp 0.3s ease-out;
}

@keyframes slideUp {
  from {
    transform: translateY(10px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

.register-header {
  text-align: center;
  margin-bottom: 2rem;
}

.logo {
  font-size: 2.5rem;
  margin-bottom: 1rem;
}

.register-header h1 {
  font-size: 1.875rem;
  font-weight: 700;
  color: #111827;
  margin-bottom: 0.5rem;
}

.register-header p {
  color: #6b7280;
}

.progress-container {
  margin-bottom: 2rem;
}

.progress-steps {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.step {
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 500;
  font-size: 0.875rem;
  background: #e5e7eb;
  color: #6b7280;
  transition: all 0.2s;
  position: relative;
}

.step:not(:last-child)::after {
  content: "";
  position: absolute;
  right: -50%;
  width: 100%;
  height: 2px;
  background: #e5e7eb;
  z-index: -1;
}

.step.active {
  background: #fd5068;
  color: white;
  box-shadow: 0 0 0 4px rgba(253, 80, 104, 0.2);
}

.step.completed {
  background: #fd5068;
  color: white;
}

.step.completed::after,
.step.active::after {
  background: #fd5068;
}

.step-title {
  text-align: center;
}

.step-title h3 {
  font-size: 1.125rem;
  font-weight: 500;
  color: #111827;
}

.register-form {
  margin-bottom: 2rem;
}

.step-content {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  min-height: 300px;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.form-group label {
  font-size: 0.875rem;
  font-weight: 500;
  color: #374151;
}

.form-group input,
.form-group select,
.form-group textarea {
  width: 100%;
  padding: 0.75rem 1rem;
  border: 1px solid #d1d5db;
  border-radius: 0.5rem;
  font-size: 1rem;
  transition: all 0.2s;
  font-family: inherit;
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #fd5068;
  box-shadow: 0 0 0 3px rgba(253, 80, 104, 0.1);
}

.password-container {
  position: relative;
}

.password-toggle {
  position: absolute;
  right: 0.75rem;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  cursor: pointer;
  font-size: 1rem;
}

.button-group {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(80px, 1fr));
  gap: 0.5rem;
}

.option-btn {
  padding: 0.75rem 1rem;
  border: 2px solid #d1d5db;
  border-radius: 0.5rem;
  background: white;
  color: #374151;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.option-btn:hover {
  border-color: #9ca3af;
}

.option-btn.active {
  border-color: #fd5068;
  background: rgba(253, 80, 104, 0.05);
  color: #fd5068;
}

.bio-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.character-count {
  font-size: 0.875rem;
  color: #6b7280;
}

.bio-tips {
  background: rgba(59, 130, 246, 0.05);
  border: 1px solid rgba(59, 130, 246, 0.2);
  border-radius: 0.5rem;
  padding: 1rem;
}

.bio-tips h4 {
  color: #1d4ed8;
  margin-bottom: 0.5rem;
  font-size: 0.875rem;
}

.bio-tips ul {
  margin: 0;
  padding-left: 1.25rem;
}

.bio-tips li {
  color: #1e40af;
  font-size: 0.875rem;
  margin-bottom: 0.25rem;
}

.error {
  color: #dc2626;
  font-size: 0.875rem;
}

.error-message {
  background: #fef2f2;
  border: 1px solid #fecaca;
  color: #dc2626;
  padding: 0.75rem 1rem;
  border-radius: 0.5rem;
  margin-bottom: 1rem;
}

.nav-buttons {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  margin-top: 1.5rem;
}

.spacer {
  flex: 1;
}

.back-btn {
  padding: 0.75rem 1.5rem;
  background: #f3f4f6;
  color: #374151;
  border: none;
  border-radius: 0.5rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.back-btn:hover:not(:disabled) {
  background: #e5e7eb;
}

.next-btn {
  padding: 0.75rem 1.5rem;
  background: linear-gradient(to right, #fd5068, #ff7854);
  color: white;
  border: none;
  border-radius: 0.5rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
}

.next-btn:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
}

.next-btn:disabled,
.back-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.loading {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.spinner {
  width: 1rem;
  height: 1rem;
  border: 2px solid transparent;
  border-top: 2px solid currentColor;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.footer {
  text-align: center;
  padding-top: 1.5rem;
  border-top: 1px solid #e5e7eb;
}

.footer p {
  color: #6b7280;
  font-size: 0.875rem;
}

.login-link {
  color: #fd5068;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.2s;
}

.login-link:hover {
  color: #db2777;
}

/* Photo Upload Styles */
.photo-upload-section {
  text-align: center;
}

.photo-upload-section h4 {
  font-size: 1.25rem;
  font-weight: 600;
  color: #111827;
  margin-bottom: 0.5rem;
}

.photo-instructions {
  color: #6b7280;
  margin-bottom: 1.5rem;
  font-size: 0.875rem;
}

.photo-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 1rem;
  margin-bottom: 1rem;
}

.photo-slot {
  aspect-ratio: 1;
  position: relative;
  border-radius: 0.75rem;
  overflow: hidden;
}

.photo-upload-placeholder {
  width: 100%;
  height: 100%;
  position: relative;
}

.photo-input {
  display: none;
}

.photo-label {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  border: 2px dashed #d1d5db;
  border-radius: 0.75rem;
  background: #f9fafb;
  color: #6b7280;
  cursor: pointer;
  transition: all 0.2s;
  position: relative;
}

.photo-label:hover {
  border-color: #fd5068;
  background: #fdf2f8;
  color: #fd5068;
}

.upload-icon {
  font-size: 2rem;
  margin-bottom: 0.5rem;
}

.photo-label span {
  font-size: 0.75rem;
  font-weight: 500;
}

.required-badge {
  position: absolute;
  top: 4px;
  right: 4px;
  background: #fd5068;
  color: white;
  font-size: 0.625rem;
  padding: 2px 6px;
  border-radius: 9999px;
  font-weight: 500;
}

.photo-preview {
  width: 100%;
  height: 100%;
  position: relative;
}

.photo-preview img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 0.75rem;
}

.photo-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.2s;
  border-radius: 0.75rem;
}

.photo-preview:hover .photo-overlay {
  opacity: 1;
}

.remove-photo-btn {
  background: none;
  border: none;
  color: white;
  cursor: pointer;
  font-size: 1.5rem;
  padding: 0.5rem;
  border-radius: 50%;
  transition: transform 0.2s;
}

.remove-photo-btn:hover {
  transform: scale(1.1);
}

.primary-badge {
  position: absolute;
  bottom: 4px;
  left: 4px;
  background: #059669;
  color: white;
  font-size: 0.625rem;
  padding: 2px 6px;
  border-radius: 9999px;
  font-weight: 500;
}

.is-primary .photo-label {
  border-color: #059669;
  background: #ecfdf5;
}

.photo-tips {
  background: rgba(253, 80, 104, 0.05);
  border: 1px solid rgba(253, 80, 104, 0.2);
  border-radius: 0.5rem;
  padding: 1rem;
  text-align: left;
  margin-top: 1rem;
}

.photo-tips h4 {
  color: #fd5068;
  margin-bottom: 0.5rem;
  font-size: 0.875rem;
}

.photo-tips ul {
  margin: 0;
  padding-left: 1.25rem;
}

.photo-tips li {
  color: #dc2626;
  font-size: 0.875rem;
  margin-bottom: 0.25rem;
}
</style>
