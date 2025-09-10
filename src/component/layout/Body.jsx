import React, { Suspense } from "react";
import { Route, Routes, BrowserRouter } from "react-router-dom";
import routes from "../../routes";

const loading = (
  <div className="pt-3 text-center">
    <div className="sk-spinner sk-spinner-pulse"></div>
  </div>
);

const TheBody = (props) => {
  return (
    <div className="">
      <Suspense fallback={loading}>
        <Routes>
          {routes.map((route, idx) => {
            return (
              route.component && (
                <Route
                  key={idx}
                  path={route.path}
                  exact={route.exact}
                  element={<route.component {...props}/>}
                />
              )
            );
          })}
        </Routes>
      </Suspense>
    </div>
  );
};

export default React.memo(TheBody);
