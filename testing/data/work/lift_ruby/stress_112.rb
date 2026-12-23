class SeqThrown < StandardError
    attr_reader :value
    def initialize(value)
        @value = value
        super("thrown value")
    end
end
def __copy(value)
    Array === value || Hash === value ? value.dup : value
end
def __num(value)
    case value
    when Integer, Float then value
    when true then 1
    when String
        value = value[0, 64]
        value.include?(".") ? value.to_f : value.to_i
    else 0
    end
end
def __math(op, left, right)
    if %i[& | ^ << >>].include?(op)
        left = __to_i(left)
        right = __to_i(right)
        right &= 31 if op == :<< || op == :>>
    end
    left.public_send(op, right)
end
def __js_op(op, left, right)
    plain = [left, right].all? { |value| Numeric === value || value.nil? || value == true || value == false }
    return "#{left}#{right}" if op == :+ && !plain
    return false if %i[< <= > >=].include?(op) && (left.nil? || right.nil?)
    left = __num(left)
    right = __num(right)
    left = left.to_f if op == :/ || op == :% || op == :**
    __math(op, left, right)
rescue StandardError
    0
end
def __to_i(value)
    case value
    when true then 1
    when Float then value.finite? ? value.to_i : 0
    else value.respond_to?(:to_i) ? value.to_i : 0
    end
end
def __thrown(value)
    Exception === value || (Class === value && value <= Exception) ? value : SeqThrown.new(value)
end
def __caught(error)
    SeqThrown === error ? error.value : error
end
return
v15 = 4
puts(v15, (-5))
v27 = nil
puts(v27)
v6 = nil
raise(__thrown(v6))
begin
    v3 = StandardError.new("boom")
    raise(__thrown(v3))
rescue StandardError, SystemStackError => v41
    v41 = __caught(v41)
end
v15 = 4
v30 = ->(*) do
    v31 = __copy(v15)
    v31 = (v31 + 5 rescue __js_op(:+, v31, 5))
    v29 = __copy(v31)
    return v29
end
v36 = v30.call()
v20 = "only here"
puts(v36, 1, v20)
v37 = nil
puts(v37)
return
