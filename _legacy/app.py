import streamlit as st
import os
from ai_handler import analyze_image, get_api_key

st.set_page_config(page_title="Aquarium AI Advisor", page_icon="🐠", layout="wide")

st.title("🐠 Aquarium AI Advisor")
st.markdown("### Upload a photo of your tank, fish, or plants for instant diagnosis.")

# Sidebar for API Key (if not in env) and Info
with st.sidebar:
    st.header("Settings")
    
    api_key = get_api_key()
    if not api_key:
        api_key_input = st.text_input("OpenAI API Key", type="password", help="Enter your OpenAI API Key here if not set in .env")
        if api_key_input:
            api_key = api_key_input
            os.environ["OPENAI_API_KEY"] = api_key
    
    if api_key:
        st.success("API Key is set ✅")
    else:
        st.warning("Please provide an API Key to use the AI.")

    st.markdown("---")
    st.markdown("**Disclaimer:** This tool provides advice based on AI analysis. Always consult a professional veterinarian for serious medical issues.")

col1, col2 = st.columns([1, 1])

with col1:
    st.subheader("1. Upload Image")
    uploaded_file = st.file_uploader("Choose an image...", type=["jpg", "jpeg", "png", "webp"])
    
    if uploaded_file is not None:
        st.image(uploaded_file, caption='Uploaded Image', use_column_width=True)

    st.subheader("2. Context (Optional)")
    context = st.text_area("Describe the issue or your tank setup:", placeholder="e.g., My Betta fish is not eating and has white spots...")

with col2:
    st.subheader("3. AI Diagnosis")
    
    if st.button("Analyze Image", type="primary"):
        if not uploaded_file:
            st.error("Please upload an image first.")
        elif not api_key:
            st.error("Please enter your OpenAI API Key in the sidebar.")
        else:
            with st.spinner("Analyzing your aquarium... (This may take 10-20 seconds)"):
                # Reset file pointer just in case
                uploaded_file.seek(0)
                result = analyze_image(uploaded_file, context, api_key)
                st.markdown(result)
