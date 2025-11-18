import Cards from "../Components/Cards";

const Cardsection = () => {
  const cardInfo = {
    title: "",
    text: "Get weekly deals, valuable health information and more.",
    buttonLabel: "Learn More",
  };

  return (
    <div className=" p-6 rounded-lg shadow-lg">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* 1st Card with image */}
        <Cards
          title="Exclusive offers for you"
          text="Get weekly deals, valuable health information and more"
          buttonLabel="SIGN UP"
          bgcolor={"#d9f3fb"}
        />

        {/* 2nd Card with image */}
        <Cards
          title="Join Our Community"
          text="Get weekly deals, valuable health information and more"
          buttonLabel="JOIN FREE NOW"
          bgcolor={"#f9ffe0"}
        />

        {/* 3rd Card with button */}
        <Cards
          title="Get our FREE app Now!"
          text="Get weekly deals, valuable health information and more.."
          extraContent={
            <div className="flex gap-4 mt-4">
              <img
                src="https://gramentheme.com/html/addina/assets/imgs/app/play-store.png"
                className="w-32 bg-black"
              />
              <img
                src="https://gramentheme.com/html/addina/assets/imgs/app/apple-store.png"
                className="w-32 bg-black"
              />
            </div>
          }
          bgcolor={"#ffe2e5"}
        />
      </div>
    </div>
  );
};

export default Cardsection;
