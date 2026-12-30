SEQ_TOLERATED = [
    TypeError, ArgumentError, NameError, IndexError, RangeError, FrozenError, RegexpError, EncodingError,
    ZeroDivisionError
].freeze
def __copy(value)
    Array === value || Hash === value ? value.dup : value
end
def __append(object, value)
    if Hash === object
        object[(object.keys.grep(Integer).max || -1) + 1] = value
    elsif object.respond_to?(:<<)
        object << value
    end
    value
rescue *SEQ_TOLERATED
    value
end
v27 = nil
v1 = []
v2 = 2
v25 = __append((v1 ||= []), v2)
return
v2 = 2
v3 = ->(*) do
    return
    v4 = __copy(v1)
    v4 = (3 + 5)
    v2 = __copy(v4)
    return v27
    return
end
puts(2, 9, v3)
