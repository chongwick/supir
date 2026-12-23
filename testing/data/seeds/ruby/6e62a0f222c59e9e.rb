    cv = ConditionVariable.new
    -> { cv.marshal_dump }.should.raise(TypeError, /can't dump/)
