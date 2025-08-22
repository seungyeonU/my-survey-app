new Vue({
  el: "#app",
  data: {
    form: { name: "", country: "", feedback: "" },
    responses: []
  },
  methods: {
    async submitSurvey() {
      await axios.post("http://localhost:3000/submit", this.form);
      this.loadResponses();
      this.form = { name: "", country: "", feedback: "" }; // reset
    },
    async loadResponses() {
      const res = await axios.get("http://localhost:3000/responses");
      this.responses = res.data;
    }
  },
  mounted() {
    this.loadResponses();
  }
});
