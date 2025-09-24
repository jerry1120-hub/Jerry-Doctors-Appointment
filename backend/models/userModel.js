import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    image: { type: String, default:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJcAAACUCAMAAACp1UvlAAAAYFBMVEXZ3OFwd3/d4OVxd31weHtydn9yd3tweH3U19xtdXhpbnLg4+htdHza3uHW2t7N0dWprbHHy9C5vcGboKShp6pmb3F6f4N2fISHjI+AhYmNkpaUmZ2GipHBxspnbnd8gokpu7sRAAAESUlEQVR4nO2a29aqIBCAdcADSCqopZnt93/Ljf6rXX+7DJRDF3x3rS781jAMwyGKAoFAIBAIBAKBQCAQCAQCgUAg4BeY8S3xBEBZ8WmaeFV+jxsUIMbLKSaExafLKKDwbbQAVUOujMU/MEZJwyPvQYOywTSNH0hTipvSsxiImMX/wzLhVezQ0ldaMmi09WiVXzr8UitGiA65r5CVPX1ttZjRPvfkNfxO+CevlA5erGB8nVp36OhBq2i7D1pz8jsvscBp9slLJj93nfvl5dMozrC+dKtV1CtT8U7W1W5HsiQrU/FhJDF2GjCo10rEoxepXWZYPiAVLTmQaHBYXUGoJP0PncMVvDire5Gzu8yHjyX1TkqdxQum7mNNffCaXIkVNVGPF2LOZiSMqeJ0nGGjK6+y1/K6uKoU+aDl9ac6uPGqjjpe8Xd6JckpeH2pl1bex3++dD46qxORTv1CyF0vfdbwwuTsSgsanfWRNK4aHag1+onk6m7d5lpe7vaQoOGF3fWFUTFo9NGDwz5abVe74HRny0/q48jdaUWl8oaIOateMyAU99spdXsADFip4qMUuz1ogkmp5CPi/Lx8JG+Ooh9xm10zUOLPEWMn9/ceCiOJkbOt9qOYYOvFgiE/lzGFyBB6My3lHyQTni78oBreHWemKRkqb1dXUNbk9VhSUnu9g4S8PWJC8I1sbpwJPrbeLq1uFLloBtJ1HZmh1ysZGpF/w1UyQFRNdduM49jU9SR3Zb5jdQegWPi+pwqBgF0OM74lfgO3+fg1E3J5xJRPop7L11zABM8j3y+b5Ne5aHssqz1lCWNJwiilHe5bwSNfagAH3l5OjJFMcm9w5A/G0OnSch9Rg4LXx44mSfKyn0gSROlQc8dmAHyc+4bsjZYUQ7IFI3h0aQYgzp3a0RzpzqJwZFZUjYyE2r4Wy6iOThpX2aNSmekKm8cZ2SlmhNb2t2tFNVCdw/s5aPZ7fYhammpdKixeKKPtwaIZlOP13QT8ABvtjSVUmLwtDB/ABNsay4KfmPp57zMZO9o5mAbx5o2jKnbO6Aqhm+/PIJSaF5PR2me1mBmPGExYsZKueqWp2RyDaucY3sQQMTory17jBm0VYvI2EkayvUD8BlNzz08KQffOxQeMPQgDnmmviStgbCj34WwquX5gFyNeqncu6lyNHLzmx3eHu5s5Gni5oHXJrghpdo8k5MZKxB1Mdh+/fn7NvoGE7X27APy0sRFc9UrSncsRtMyKF2v3eZUGuohXoHTXMglC4wWtlte+TgyM9RHP7Cr6wFPDpf6BHask1MR0qf/HrmfAGu/Gtb12XH3n9rTkYrS55sNkaTYubH9nXjQ2vba/o7NXJWbSfmu88qP5VuLBa2sXBhxb9dq6x4XdJxLrsI1Lkc2qunhtrKyyx7HqdW233b5Bc7WpFbOtXb7FVWjx2rgSHXoLWw4DXpFtr/5LvS4rvfRfbdQ+1alOEPIAAAAASUVORK5CYII="},
    address: { type: Object, default: {line1:'', line2:''} },
    gender: {type:String,default:"Not Selected" },
    dob: {type:String,default:"Not Selected" },
    phone: {type:String,default:'000000000' }
  },
);

const userModel =
  mongoose.models.user || mongoose.model("user", userSchema);

export default userModel;