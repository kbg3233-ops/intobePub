<%@ page contentType = "text/html; charset=UTF-8" %>
<%@ include file="../inc/header.jsp" %>
<div class="sub-top-bg-01">
	<div class="layout-inner">
		<h2 class="sub-tit">결재내역</h2>
	</div>
</div>

<div class="sub-contents">
	<div class="layout-inner">

		<div class="tab-wrap tab-scroll-menu" style="--m-pos: sticky; --m-top: var(--init-header-height); --m-z-idx: 10;">
			<ul class="tab-menu-01">
				<li class="active"><a href="">미결재 3</a></li>
				<li><a href="">결재완료 8</a></li>
				<li><a href="">참조자 8</a></li>
			</ul>
		</div>

		<form style="--mg-t: 80px; --m-mg-t: 8.33vw;">
			<div style="--dp: flex; --gap-x: 10px; --m-flex-d: column; --m-gap-y: 1.67vw;">
				<div style="--dp: flex; --gap-x: 10px; --max-w: 700px; --m-max-w: 100%; --flex-g: 0; --m-dp: grid; --grid-t-col: 2; --m-gap-a: 1.67vw;">
					<div class="sel-type">
						<select>
							<option>결재구분</option>
						</select>
					</div>
					<div class="sel-type">
						<select>
							<option>제목</option>
						</select>
					</div>
					<div class="sel-type">
						<select>
							<option>전체</option>
						</select>
					</div>
					<div class="sel-type">
						<select>
							<option>전체</option>
						</select>
					</div>
				</div>
				<div style="--dp: flex; --gap-x: 10px; --flex-g: 1; --m-dp: grid; --m-grid-t-col: 4; --m-gap-a: 1.67vw;">
					<div class="form-txt-type-01" style="--form-pd-r: 0; --m-grid-col: 3;">
						<input type="text" placeholder="키워드로 검색해 보세요.">
						<div class="pc">
							<button type="button" class="part-icon"><i class="ic-del-02">지우기</i></button>
						</div>
						<a href="#" class="part-icon"><i class="ic-zoom">검색</i></a>
					</div>
					<button type="button" class="btn-type mobile" style="--btn-w: 100%;">검색</button>
				</div>
			</div>
		</form>

		<div class="brd-wrap" style="--mg-t: 60px; --m-mg-t: 8.33vw;">
			<div class="brd-top">
				<div style="--dp: flex; --items-a: center; --content-a: space-between; --m-gap-y: 3.33vw;">
					<div style="--dp: flex; --gap-x: 20px;">
						<p class="brd-tot">전체 <strong>167</strong></p>
						<div class="tooltip-wrap pc">
							<i class="ic-quest"></i>
							<div class="ttip-wrap">
								<ul class="bul-cir">
									<li>결재 요청이 있습니다. 결재하기 버튼을 클릭하여, 상세 신청 내용을 확인 하시고, 결재 승인처리를 하실 수 있습니다.</li>
								</ul>
							</div>
						</div>
					</div>
					<ul class="mark-v-bar-01">
						<li>
							<div class="form-slt-btn-tran">
								<input id="93c7lted8z" type="radio" name="boardFlt" checked>
								<label for="93c7lted8z" class="part-slt-txt">신청 날짜 빠른순</label>
							</div>
						</li>
						<li>
							<div class="form-slt-btn-tran">
								<input id="emgulu5en5s" type="radio" name="boardFlt">
								<label for="emgulu5en5s" class="part-slt-txt">신청 날짜 늦은순</label>
							</div>
						</li>
					</ul>
				</div>
			</div>

			<ul style="--dp: grid; --mg-t: 20px; --gap-y: 20px; --m-mg-t: 2.78vw;">
				<li class="box-type-01" style="--dp: flex; --content-x: space-between; --items-y: center;">
					<div>
						<div class="pc">
							<h3 class="brd-tit ellipsis">글로벌 리더 양성과정 글로벌 양성과정 글로벌 양성과정 글로벌 양성과정 글로벌 양성과정 글로벌 양성과정 글로벌 리더 양성과정글로벌 리더 양성과정글로벌 리더 양성과정</h3>
							<div class="mark-v-bar-01" style="--mg-t: 10px;">
								<span>결재구분 <span style="--ft-c: black;">사외교육 과정개설</span> </span>
								<span>결재요청자 <span style="--ft-c: black;">관리자</span></span>
								<span>결재요청일시 <span style="--ft-c: black;">2025.07.23 15:19:58</span> </span>
							</div>
						</div>
						<div class="mobile">
							<div style="--dp: grid; --gap-y: 1.39vw;">
								<span>결재구분 <span style="--ft-c: black;">사외교육 과정개설</span> </span>
								<span>결재요청자 <span style="--ft-c: black;">관리자</span></span>
								<span>결재요청일시 <span style="--ft-c: black;">2025.07.23 15:19:58</span> </span>
							</div>
						</div>
					</div>
					<div style="--dp: flex; --gap-x: 20px; --items-y: center;">
						<div style="--w: 124px; --m-w: auto;">
							<button type="button" class="btn-type-dblu" style="--btn-w: 100%; --m-btn-h: 7.78vw; --m-btn-ft-s: 3.33vw; --m-btn-pd-x: 4.17vw;">결제하기</button>
						</div>
					</div>
				</li>
			</ul>
			<%@ include file="../inc/brd_paging.jsp" %>
		</div>
	</div>
</div>
<%@ include file="../inc/footer.jsp" %>
