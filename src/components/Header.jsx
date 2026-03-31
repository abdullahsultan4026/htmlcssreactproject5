export default function Header() {
  return (
    <>
      <div id="container">
        <div id="classone">
          <i class="fa-solid fa-location-dot" id="para1"></i>
          <p id="para2">Address</p>
          <p id="para3">Surkhet,Npi2</p>
          <p id="para4">Birendranagar 06</p>
        </div>

        <br />
        <br />
        <div id="classtwo">
          <i class="fa-solid fa-phone" id="para5"></i>
          <p id="para6">Phone</p>
          <p id="para7">0068 8923 5432</p>
          <p id="para8">0032 3838 2828</p>
        </div>

        <br />
        <br />
        <div id="classthree">
          <i class="fa-solid fa-phone" id="para5"></i>
          <p id="para6">Email</p>
          <p id="para7">abcd@gmail.com</p>
          <p id="para8">anas@gmail.com</p>
        </div>
        <br />

        <div id="classfour">
          <h1 id="para9">Send us a message</h1>
          <p id="para10">
            If you any work from me or any type of qruires of related to my
            teturials,you can send me
          </p>
          <p id="para11">message from here.it's my pleasure to help you.</p>
          <input type="text" placeholder="Enter Your Name" id="para12" />
          <br />
          <br />
          <input type="text" placeholder="Enter Your Email" id="para13" />
          <br />
          <br />
          <textarea placeholder="Enter Your Message" id="para14"></textarea>
          <br />
          <br />
          <button>Submit</button>
        </div>
      </div>
    </>
  );
}
